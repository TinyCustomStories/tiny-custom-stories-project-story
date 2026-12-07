import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { DependencyExplorer } from '../src/DependencyExplorer';
import snapshot from '../src/public-dependency-snapshot.json';

afterEach(cleanup);

describe('public dependency explorer', () => {
  it('reconciles all open cards and only publishes approved metadata fields', () => {
    expect(snapshot.items.length).toBe(snapshot.sourceOpenCount);
    const numbers = new Set(snapshot.items.map(({ number }) => number));
    expect(numbers.size).toBe(snapshot.sourceOpenCount);
    const pairs = new Set();
    for (const item of snapshot.items) {
      expect(Object.keys(item).sort()).toEqual(
        [
          'number',
          'status',
          'title',
          'workstream',
          ...(item.withheld ? ['withheld'] : []),
        ].sort(),
      );
      expect(snapshot.workstreams).toContain(item.workstream);
      expect(item.title.length).toBeGreaterThan(3);
      expect(item.title).not.toMatch(/https?:|\bW\d{3}\b/);
    }
    for (const edge of snapshot.links) {
      expect(Object.keys(edge).sort()).toEqual(['from', 'kind', 'to']);
      expect(
        numbers.has(edge.from) && numbers.has(edge.to) && edge.from !== edge.to,
      ).toBe(true);
      expect(['start', 'outcome']).toContain(edge.kind);
      expect(pairs.has(`${edge.from}:${edge.to}`)).toBe(false);
      pairs.add(`${edge.from}:${edge.to}`);
    }
  });

  it('combines the workstream, status, and search filters and reports the Ready count', () => {
    render(<DependencyExplorer />);
    const cards = within(screen.getByRole('region', { name: 'Issue cards' }));
    fireEvent.click(screen.getByRole('button', { name: /^All issues/ }));
    expect(cards.getAllByRole('button')).toHaveLength(snapshot.sourceOpenCount);
    fireEvent.click(screen.getByRole('button', { name: /^Ready to start/ }));
    const ready = snapshot.items.filter(
      ({ status }) => status === 'Ready',
    ).length;
    expect(cards.queryAllByRole('button')).toHaveLength(ready);

    fireEvent.click(
      within(screen.getByRole('navigation', { name: 'Workstreams' })).getByRole(
        'button',
        { name: /^Tiny Games/ },
      ),
    );
    fireEvent.change(screen.getByRole('combobox', { name: 'Board status' }), {
      target: { value: 'Todo' },
    });
    expect(cards.getAllByRole('button')).toHaveLength(
      snapshot.items.filter(
        ({ workstream, status }) =>
          workstream === 'Tiny Games' && status === 'Todo',
      ).length,
    );
    fireEvent.change(screen.getByRole('searchbox', { name: 'Find an issue' }), {
      target: { value: '#1695' },
    });
    expect(cards.getAllByRole('button')).toHaveLength(1);
    expect(cards.getByRole('button', { name: /^#1695/ })).toBeTruthy();
  });

  it('traces arrow directions and both dependency types across clickable cards', () => {
    render(<DependencyExplorer />);
    const workstreams = within(
      screen.getByRole('navigation', { name: 'Workstreams' }),
    );
    fireEvent.click(workstreams.getByRole('button', { name: /^Tiny Games/ }));
    const graph = screen.getByRole('region', { name: 'Dependency diagram' });
    expect(
      graph.querySelector(
        'path[data-from="1694"][data-to="1695"][data-kind="start"]',
      ),
    ).toBeTruthy();
    expect(
      graph.querySelector(
        'path[data-from="1695"][data-to="1685"][data-kind="outcome"]',
      ),
    ).toBeTruthy();
    fireEvent.click(within(graph).getByRole('button', { name: /^#1695/ }));
    const detail = within(
      screen.getByRole('complementary', { name: 'Issue details' }),
    );
    expect(detail.getByRole('heading', { name: /^#1695/ })).toBeTruthy();
    expect(
      detail.getByRole('heading', { name: 'Before this can start' }),
    ).toBeTruthy();
    fireEvent.click(detail.getByRole('button', { name: /^#1694/ }));
    expect(detail.getByRole('heading', { name: /^#1694/ })).toBeTruthy();
    expect(detail.getByText(/details are private/)).toBeTruthy();
  });
});
