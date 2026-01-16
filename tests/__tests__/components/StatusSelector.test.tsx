// __tests__/components/StatusSelector.test.tsx
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { StatusSelector } from '../../../src/components/status/StatusSelector';

describe('StatusSelector', () => {
  test('renders preset statuses', () => {
    render(<StatusSelector onStatusChange={() => { }} selectedStatus="online" />);
    expect(screen.getByText(/Online/i)).toBeInTheDocument();
  });

  test('calls onStatusChange when a status is selected', () => {
    const onStatusChange = jest.fn();
    render(<StatusSelector onStatusChange={onStatusChange} selectedStatus="online" />);
    // assuming dropdown options render and have an option with text 'Busy'
    fireEvent.click(screen.getByText(/Busy/i));
    expect(onStatusChange).toHaveBeenCalled();
  });
});
