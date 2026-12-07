import React from 'react';
import snapshot from './public-dependency-snapshot.json';
import './dependency-explorer.css';

type Issue = (typeof snapshot.items)[number];
type Link = (typeof snapshot.links)[number];
type View = 'all' | 'ready';

const issues = snapshot.items;
const links = snapshot.links;
const byNumber = new Map(issues.map((issue) => [issue.number, issue]));
const statuses = [
  'Ready',
  'In Progress',
  'In Review',
  'Todo',
  'Blocked',
  'Needs Decision',
  'Done',
  'Unassigned',
];
const readyCount = issues.filter((issue) => issue.status === 'Ready').length;
const initialIssue = issues.find(
  ({ number, status }) =>
    status === 'In Progress' &&
    links.some(
      (edge) =>
        edge.from === number &&
        edge.kind === 'start' &&
        links.some(
          ({ from, to, kind }) =>
            from !== number &&
            to === edge.to &&
            kind === 'start' &&
            byNumber.get(from)?.status === 'In Progress',
        ),
    ),
)?.number;
const observedDate = new Intl.DateTimeFormat('en', {
  dateStyle: 'medium',
  timeZone: 'UTC',
}).format(new Date(snapshot.observedAt));
const cardWidth = 222;
const cardHeight = 116;
const columnStep = 302;
const rowStep = 140;
const margin = 18;

function statusStyle(status: string) {
  return status.toLowerCase().replaceAll(' ', '-');
}

function Status({ status }: { status: string }) {
  return (
    <span
      className={`dependency-status dependency-status--${statusStyle(status)}`}
    >
      {status}
    </span>
  );
}

function IssueCard({
  issue,
  selected,
  onSelect,
  position,
}: {
  issue: Issue;
  selected: boolean;
  onSelect: (number: number) => void;
  position?: { x: number; y: number };
}) {
  return (
    <button
      className={`dependency-card${position ? ' dependency-card--node' : ''}`}
      type="button"
      aria-pressed={selected}
      onClick={() => onSelect(issue.number)}
      style={
        position && {
          left: position.x,
          top: position.y,
          width: cardWidth,
          height: cardHeight,
        }
      }
    >
      <span className="dependency-card-meta">
        <span>#{issue.number}</span>
        <Status status={issue.status} />
      </span>
      <strong>{issue.title}</strong>
      <small>{issue.workstream}</small>
    </button>
  );
}

function positionGraph(nodes: Issue[], edges: Link[]) {
  const remaining = new Set(nodes.map(({ number }) => number));
  const positions = new Map<number, { x: number; y: number }>();
  let column = 0;
  let maxRows = 0;
  while (remaining.size) {
    const layer = [...remaining].filter(
      (number) =>
        !edges.some(({ from, to }) => to === number && remaining.has(from)),
    );
    // Keep cyclic source records visible if a later snapshot introduces a cycle.
    const layerNumbers = layer.length ? layer : [...remaining];
    layerNumbers.forEach((number, row) => {
      positions.set(number, {
        x: margin + column * columnStep,
        y: margin + row * rowStep,
      });
      remaining.delete(number);
    });
    maxRows = Math.max(maxRows, layerNumbers.length);
    column++;
  }
  return {
    positions,
    width: margin * 2 + (column - 1) * columnStep + cardWidth,
    height: margin * 2 + (maxRows - 1) * rowStep + cardHeight,
  };
}

function DependencyGraph({
  nodes,
  selected,
  onSelect,
  label,
}: {
  nodes: Issue[];
  selected: number | undefined;
  onSelect: (number: number) => void;
  label: string;
}) {
  const graphId = React.useId();
  const scroll = React.useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = React.useState(1);
  const drag = React.useRef<{
    x: number;
    y: number;
    left: number;
    top: number;
  } | null>(null);
  const [dragging, setDragging] = React.useState(false);
  const cached = React.useMemo(() => {
    const numbers = new Set(nodes.map((issue) => issue.number));
    const edges = links.filter(
      ({ from, to }) => numbers.has(from) && numbers.has(to),
    );
    return { edges, ...positionGraph(nodes, edges) };
  }, [nodes]);
  const { edges, positions, width, height } = cached;

  function fitGraph() {
    if (scroll.current) {
      setZoom(Math.min(1, (scroll.current.clientWidth - 2) / width));
      scroll.current.scrollTo({ left: 0, top: 0 });
    }
  }

  function startPan(event: React.PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType !== 'mouse' ||
      event.button !== 0 ||
      (event.target as Element).closest('button')
    )
      return;
    const canvas = event.currentTarget;
    drag.current = {
      x: event.clientX,
      y: event.clientY,
      left: canvas.scrollLeft,
      top: canvas.scrollTop,
    };
    canvas.setPointerCapture(event.pointerId);
    setDragging(true);
  }

  function pan(event: React.PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    const { x, y, left, top } = drag.current;
    event.currentTarget.scrollTo(
      left + x - event.clientX,
      top + y - event.clientY,
    );
  }

  function stopPan() {
    drag.current = null;
    setDragging(false);
  }

  return (
    <section className="dependency-graph" aria-label="Dependency diagram">
      <div className="dependency-graph-bar">
        <div>
          <strong>Dependency diagram</strong>
          <small>
            {label} · {nodes.length} cards
          </small>
        </div>
        <div className="dependency-zoom" aria-label="Diagram controls">
          <button
            type="button"
            aria-label="Zoom out"
            disabled={zoom <= 0.55}
            onClick={() => setZoom(Math.max(0.55, zoom - 0.15))}
          >
            −
          </button>
          <button type="button" onClick={fitGraph}>
            Fit
          </button>
          <button
            type="button"
            aria-label="Zoom in"
            disabled={zoom >= 1.3}
            onClick={() => setZoom(Math.min(1.3, zoom + 0.15))}
          >
            +
          </button>
        </div>
      </div>
      <div className="dependency-legend">
        <span>
          <i className="dependency-line" aria-hidden="true" />
          Blocks start
        </span>
        <span>
          <i
            className="dependency-line dependency-line--outcome"
            aria-hidden="true"
          />
          Needed for full outcome
        </span>
      </div>
      <div
        className={`dependency-canvas${dragging ? ' dependency-canvas--dragging' : ''}`}
        ref={scroll}
        tabIndex={0}
        onPointerDown={startPan}
        onPointerMove={pan}
        onLostPointerCapture={stopPan}
        aria-label="Scrollable diagram. Choose a card to trace its dependencies."
      >
        {nodes.length ? (
          <div
            className="dependency-zoom-space"
            style={{ width: width * zoom, height: height * zoom }}
          >
            <div
              className="dependency-graph-space"
              style={{ width, height, transform: `scale(${zoom})` }}
            >
              <svg
                width={width}
                height={height}
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  {['start', 'outcome'].map((kind) => (
                    <marker
                      key={kind}
                      id={`${graphId}-${kind}`}
                      viewBox="0 0 10 10"
                      refX="9"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto"
                    >
                      <path
                        d="M0 0L10 5L0 10Z"
                        className={`dependency-arrow--${kind}`}
                      />
                    </marker>
                  ))}
                </defs>
                {edges.map(({ from, to, kind }) => {
                  const a = positions.get(from)!;
                  const b = positions.get(to)!;
                  const start = kind === 'start';
                  const x1 = a.x + cardWidth + 1;
                  const x2 = b.x - 5;
                  const y1 = a.y + (start ? 42 : 71);
                  const y2 = b.y + (start ? 42 : 71);
                  const curve = x2 > x1 ? Math.min(90, (x2 - x1) * 0.53) : 65;
                  return (
                    <path
                      key={`${from}-${to}`}
                      data-from={from}
                      data-to={to}
                      data-kind={kind}
                      className={`dependency-edge dependency-edge--${kind}${from === selected || to === selected ? ' dependency-edge--active' : ''}`}
                      d={`M${x1},${y1} C${x1 + curve},${y1} ${x2 - curve},${y2} ${x2},${y2}`}
                      markerEnd={`url(#${graphId}-${kind})`}
                    />
                  );
                })}
              </svg>
              {nodes.map((issue) => (
                <IssueCard
                  key={issue.number}
                  issue={issue}
                  selected={issue.number === selected}
                  onSelect={onSelect}
                  position={positions.get(issue.number)}
                />
              ))}
            </div>
          </div>
        ) : (
          <p className="dependency-empty">No issues match this view.</p>
        )}
      </div>
    </section>
  );
}

function RelatedIssues({
  heading,
  edges,
  end,
  onSelect,
}: {
  heading: string;
  edges: Link[];
  end: 'from' | 'to';
  onSelect: (number: number) => void;
}) {
  return (
    <div className="dependency-related">
      <h4>{heading}</h4>
      {edges.length ? (
        <ul>
          {edges.map((edge) => {
            const issue = byNumber.get(edge[end])!;
            return (
              <li key={issue.number}>
                <button type="button" onClick={() => onSelect(issue.number)}>
                  <span>#{issue.number}</span> {issue.title}
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <p>None published.</p>
      )}
    </div>
  );
}

function IssueDetails({
  issue,
  onSelect,
  panelRef,
}: {
  issue?: Issue;
  onSelect: (number: number) => void;
  panelRef: React.RefObject<HTMLElement | null>;
}) {
  if (!issue) return null;
  const upstream = links.filter(({ to }) => to === issue.number);
  const downstream = links.filter(({ from }) => from === issue.number);
  return (
    <aside
      className="dependency-detail"
      aria-label="Issue details"
      ref={panelRef}
      tabIndex={-1}
    >
      <div className="dependency-detail-title">
        <span>{issue.workstream}</span>
        <h3>
          #{issue.number} · {issue.title}
        </h3>
        <Status status={issue.status} />
      </div>
      {issue.withheld && (
        <p className="dependency-withheld">
          A prerequisite applies here. Its details are private.
        </p>
      )}
      <div className="dependency-detail-section">
        <strong>Prerequisites</strong>
        <RelatedIssues
          heading="Before this can start"
          edges={upstream.filter(({ kind }) => kind === 'start')}
          end="from"
          onSelect={onSelect}
        />
        <RelatedIssues
          heading="For the full outcome"
          edges={upstream.filter(({ kind }) => kind === 'outcome')}
          end="from"
          onSelect={onSelect}
        />
      </div>
      <div className="dependency-detail-section">
        <strong>Dependents</strong>
        <RelatedIssues
          heading="This unlocks"
          edges={downstream.filter(({ kind }) => kind === 'start')}
          end="to"
          onSelect={onSelect}
        />
        <RelatedIssues
          heading="This supports"
          edges={downstream.filter(({ kind }) => kind === 'outcome')}
          end="to"
          onSelect={onSelect}
        />
      </div>
    </aside>
  );
}

function nearbyIssues(number: number) {
  const nearby = new Set([number]);
  for (let hop = 0; hop < 2; hop++) {
    for (const { from, to } of links.filter(
      ({ from, to }) => nearby.has(from) || nearby.has(to),
    )) {
      nearby.add(from);
      nearby.add(to);
    }
  }
  return nearby;
}

export function DependencyExplorer({
  embedded = false,
}: {
  embedded?: boolean;
}) {
  const [view, setView] = React.useState<View>(readyCount ? 'ready' : 'all');
  const [workstream, setWorkstream] = React.useState('');
  const [status, setStatus] = React.useState('');
  const [query, setQuery] = React.useState('');
  const [selection, setSelection] = React.useState(initialIssue);
  const [graphFocus, setGraphFocus] = React.useState(initialIssue);
  const panel = React.useRef<HTMLElement>(null);
  const explorer = React.useRef<HTMLDivElement>(null);
  const [fullscreen, setFullscreen] = React.useState(false);
  const [fullscreenError, setFullscreenError] = React.useState(false);

  React.useEffect(() => {
    if (embedded || !document.fullscreenEnabled) return;
    const syncFullscreen = () => {
      setFullscreen(document.fullscreenElement === explorer.current);
      setFullscreenError(false);
    };
    document.addEventListener('fullscreenchange', syncFullscreen);
    return () =>
      document.removeEventListener('fullscreenchange', syncFullscreen);
  }, [embedded]);

  async function toggleFullscreen() {
    const element = explorer.current;
    if (!element) return;
    setFullscreenError(false);
    try {
      if (document.fullscreenElement === element)
        await document.exitFullscreen();
      else await element.requestFullscreen();
    } catch {
      setFullscreenError(true);
    }
  }

  React.useEffect(() => {
    if (!embedded) return;
    const openLegacyIndex = () => {
      if (
        new URLSearchParams(window.location.hash.split('?')[1]).get(
          'section',
        ) === 'work-item-index'
      ) {
        setView('all');
        setWorkstream('');
        setStatus('');
        setQuery('');
      }
    };
    openLegacyIndex();
    window.addEventListener('hashchange', openLegacyIndex);
    return () => window.removeEventListener('hashchange', openLegacyIndex);
  }, [embedded]);

  const matches = React.useMemo(() => {
    const search = query.trim().toLowerCase().replace(/^#/, '');
    const boardStatus = view === 'ready' ? 'Ready' : status;
    return issues.filter(
      (issue) =>
        (!workstream || issue.workstream === workstream) &&
        (!boardStatus || issue.status === boardStatus) &&
        (!search ||
          `${issue.number} ${issue.title}`.toLowerCase().includes(search)),
    );
  }, [view, workstream, status, query]);
  const selected =
    matches.find(({ number }) => number === selection) ?? matches[0];
  const graphAnchor =
    matches.find(({ number }) => number === graphFocus) ?? selected;
  const diagram = React.useMemo(() => {
    if (!graphAnchor || workstream) return matches;
    const nearby = nearbyIssues(graphAnchor.number);
    return matches.filter(({ number }) => nearby.has(number));
  }, [matches, workstream, graphAnchor]);
  const parallel = diagram.filter(
    ({ status, number }) =>
      ['Ready', 'In Progress'].includes(status) &&
      !links.some(({ to, kind }) => to === number && kind === 'start') &&
      !byNumber.get(number)?.withheld,
  );

  function selectIssue(number: number, reveal = true) {
    if (!matches.some((issue) => issue.number === number)) {
      setView('all');
      setWorkstream('');
      setStatus('');
      setQuery('');
    }
    if (!diagram.some((issue) => issue.number === number))
      setGraphFocus(number);
    setSelection(number);
    if (reveal && window.matchMedia?.('(max-width: 840px)').matches) {
      window.requestAnimationFrame(() => {
        panel.current?.focus({ preventScroll: true });
        panel.current?.scrollIntoView({ block: 'nearest' });
      });
    }
  }

  function selectWorkstream(next: string) {
    setWorkstream(next);
    setView('all');
    setStatus('');
    setQuery('');
  }

  return (
    <div
      ref={explorer}
      className={`dependency-explorer ${embedded ? 'dependency-explorer--embedded' : 'dependency-explorer--standalone'}`}
      data-no-outline
    >
      <header className="dependency-header">
        <div>
          {embedded ? (
            <h3>Open issues by dependency</h3>
          ) : (
            <h1>Delivery dependencies</h1>
          )}
          <p>
            {issues.length} of {snapshot.sourceOpenCount} open issues ·{' '}
            {links.length} published relationships
          </p>
          <p>
            Board verified{' '}
            <time dateTime={snapshot.observedAt}>{observedDate} UTC</time>
          </p>
        </div>
        <div className="dependency-header-actions">
          {embedded ? (
            <a href="#/roadmap/explorer">Open full-screen explorer ↗</a>
          ) : (
            <>
              <a href="#/roadmap?section=delivery-dependencies">
                ← Back to Roadmap
              </a>
              {document.fullscreenEnabled && (
                <button type="button" onClick={toggleFullscreen}>
                  {fullscreen ? 'Exit full screen' : 'Enter full screen'}
                </button>
              )}
            </>
          )}
        </div>
      </header>
      {fullscreenError && (
        <p className="dependency-fullscreen-error" role="status">
          Full screen is unavailable. You can keep using the expanded explorer
          below.
        </p>
      )}
      <div className="dependency-layout">
        <nav className="dependency-workstreams" aria-label="Workstreams">
          <h3>Workstreams</h3>
          <div>
            {['', ...snapshot.workstreams].map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={workstream === name}
                onClick={() => selectWorkstream(name)}
              >
                {name || 'All workstreams'}
                <span>
                  {name
                    ? issues.filter(({ workstream }) => workstream === name)
                        .length
                    : issues.length}
                </span>
              </button>
            ))}
          </div>
        </nav>
        <div className="dependency-main">
          <div className="dependency-toolbar">
            <div className="dependency-views" aria-label="Issue view">
              <button
                type="button"
                aria-pressed={view === 'ready'}
                onClick={() => setView('ready')}
              >
                Ready to start <span>{readyCount}</span>
              </button>
              <button
                type="button"
                aria-pressed={view === 'all'}
                onClick={() => {
                  setView('all');
                  setStatus('');
                }}
              >
                All issues <span>{issues.length}</span>
              </button>
            </div>
            <div className="dependency-filters">
              <label>
                Find an issue{' '}
                <input
                  type="search"
                  placeholder="Title or number"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </label>
              <label>
                Board status
                <select
                  value={view === 'ready' ? 'Ready' : status}
                  onChange={(event) => {
                    setStatus(event.target.value);
                    setView('all');
                  }}
                >
                  <option value="">All statuses</option>
                  {statuses.map((label) => (
                    <option key={label}>{label}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>
          <div className="dependency-content">
            <div className="dependency-visual">
              <DependencyGraph
                nodes={diagram}
                selected={selected?.number}
                onSelect={selectIssue}
                label={
                  workstream ||
                  (graphAnchor
                    ? `Around #${graphAnchor.number}`
                    : 'Current view')
                }
              />
              {parallel.length > 1 && (
                <div className="dependency-parallel">
                  <strong>Parallel work in this diagram</strong>
                  <div>
                    {parallel.map((issue) => (
                      <button
                        key={issue.number}
                        type="button"
                        onClick={() => selectIssue(issue.number)}
                      >
                        #{issue.number} · {issue.title}
                      </button>
                    ))}
                  </div>
                  <small>
                    Ready or in progress, with no open start blocker in the
                    published map.
                  </small>
                </div>
              )}
            </div>
            <IssueDetails
              issue={selected}
              onSelect={(number) => selectIssue(number, false)}
              panelRef={panel}
            />
            <section className="dependency-results" aria-label="Issue cards">
              <h3 aria-live="polite">
                {matches.length} {matches.length === 1 ? 'issue' : 'issues'}
              </h3>
              {matches.length ? (
                <div className="dependency-cards">
                  {matches.map((issue) => (
                    <IssueCard
                      key={issue.number}
                      issue={issue}
                      selected={issue.number === selected?.number}
                      onSelect={selectIssue}
                    />
                  ))}
                </div>
              ) : (
                <p>
                  {view === 'ready' && readyCount === 0
                    ? 'The board had no Ready issues at this snapshot.'
                    : 'Try another filter or search.'}
                </p>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
