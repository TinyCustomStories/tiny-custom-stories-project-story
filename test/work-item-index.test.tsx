import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PublicWorkItemIndex } from '../src/PublicWorkItemIndex';
import snapshot from '../src/public-work-items.json';

describe('public work-item index', () => {
  it('publishes only anonymous references and public metadata', () => {
    const workstreams = [
      'Accounts & Parent Mode',
      'Child Library & Reader',
      'Engineering & Privacy',
      'Illustration',
      'Other Work',
      'Public Demo',
      'Release Readiness',
      'Story Studio',
    ];
    const statuses = [
      'Ready',
      'In Progress',
      'In Review',
      'Todo',
      'Blocked',
      'Needs Decision',
    ];
    expect(snapshot.items.length).toBeGreaterThan(0);
    expect(Object.keys(snapshot).sort()).toEqual(['items', 'observedAt']);
    for (const [index, item] of snapshot.items.entries()) {
      expect(Object.keys(item).sort()).toEqual([
        'reference',
        'status',
        'workstream',
      ]);
      expect(item.reference).toBe(`W${String(index + 1).padStart(3, '0')}`);
      expect(workstreams).toContain(item.workstream);
      expect(statuses).toContain(item.status);
    }
  });

  it('can show every entry and narrow the list by both filters', () => {
    render(<PublicWorkItemIndex />);
    const region = within(
      screen.getByRole('region', { name: 'Open work-item index' }),
    );
    const table = region.getByRole('table');
    expect(within(table).getAllByRole('row')).toHaveLength(25);
    fireEvent.click(
      region.getByRole('button', {
        name: `Show all ${snapshot.items.length} entries`,
      }),
    );
    expect(within(table).getAllByRole('row')).toHaveLength(
      snapshot.items.length + 1,
    );

    fireEvent.change(region.getByRole('combobox', { name: 'Board status' }), {
      target: { value: 'Ready' },
    });
    fireEvent.change(region.getByRole('combobox', { name: 'Workstream' }), {
      target: { value: 'Story Studio' },
    });
    const readyStories = snapshot.items.filter(
      (item) => item.status === 'Ready' && item.workstream === 'Story Studio',
    );
    expect(within(table).getAllByRole('row')).toHaveLength(
      readyStories.length + 1,
    );
    expect(within(table).getAllByText('Ready', { exact: true })).toHaveLength(
      readyStories.length,
    );
  });
});
