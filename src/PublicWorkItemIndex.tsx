import { useState } from 'react';
import snapshot from './public-work-items.json';

const firstPageSize = 24;
const workstreams = [
  ...new Set(snapshot.items.map(({ workstream }) => workstream)),
];
const statuses = [
  'Ready',
  'In Progress',
  'In Review',
  'Todo',
  'Blocked',
  'Needs Decision',
].filter((status) => snapshot.items.some((item) => item.status === status));
const snapshotDate = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  timeZone: 'UTC',
}).format(new Date(snapshot.observedAt));

export function PublicWorkItemIndex() {
  const [workstream, setWorkstream] = useState('');
  const [status, setStatus] = useState('');
  const [showAll, setShowAll] = useState(false);
  const matches = snapshot.items.filter(
    (item) =>
      (!workstream || item.workstream === workstream) &&
      (!status || item.status === status),
  );
  const visible = showAll ? matches : matches.slice(0, firstPageSize);

  return (
    <section
      className="reading-panel public-work-index"
      aria-labelledby="work-item-index"
    >
      <h2 id="work-item-index">Open work-item index</h2>
      <p>
        A snapshot of {snapshot.items.length} open issues on the project board
        as of <time dateTime={snapshot.observedAt}>{snapshotDate}</time>.
        References are anonymous and specific to this snapshot.
      </p>
      <div className="work-index-controls">
        <label>
          Workstream
          <select
            value={workstream}
            onChange={(event) => setWorkstream(event.target.value)}
          >
            <option value="">All workstreams</option>
            {workstreams.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
        <label>
          Board status
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="">All statuses</option>
            {statuses.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="work-index-summary">
        <p role="status">
          Showing {visible.length} of {matches.length} matching entries
        </p>
        {matches.length > firstPageSize && (
          <button
            type="button"
            className="button button-light"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll
              ? `Show first ${firstPageSize} entries`
              : `Show all ${matches.length} entries`}
          </button>
        )}
      </div>
      {matches.length ? (
        <table aria-label="Open work items">
          <thead>
            <tr>
              <th scope="col">Reference</th>
              <th scope="col">Workstream</th>
              <th scope="col">Board status</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((item) => (
              <tr key={item.reference}>
                <th scope="row">{item.reference}</th>
                <td>{item.workstream}</td>
                <td>
                  <span className="work-index-status" data-status={item.status}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No items match these filters.</p>
      )}
    </section>
  );
}
