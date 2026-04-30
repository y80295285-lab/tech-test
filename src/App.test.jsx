import { render, screen, fireEvent, within } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('Job Dashboard Application', () => {

  it('Test 1: should render the job list correctly', () => {
    render(<App />);
    const jobList = screen.getByTestId('job-list');
    expect(jobList).toBeInTheDocument();
    
    // Check if initial mock jobs are rendered
    expect(screen.getByText('Job Name for Sample A')).toBeInTheDocument();
    expect(screen.getByText('Job Name for Sample B')).toBeInTheDocument();
  });

  it('Test 2: should filter jobs correctly by type', () => {
    render(<App />);
    
    // Ensure both are present initially
    expect(screen.getByText('Job Name for Sample A')).toBeInTheDocument();
    expect(screen.getByText('Job Name for Sample B')).toBeInTheDocument();

    // Click the Type filter dropdown
    // MUI Select uses a hidden input, we need to click the visual element
    const typeSelect = screen.getByTestId('filter-type').querySelector('.MuiSelect-select');
    fireEvent.mouseDown(typeSelect);

    // Click the "Job Type A" option in the dropdown list
    const listbox = within(screen.getByRole('listbox'));
    fireEvent.click(listbox.getByText('Job Type A'));

    // Now Job B should not be in the document
    expect(screen.queryByText('Job Name for Sample B')).not.toBeInTheDocument();
    expect(screen.getByText('Job Name for Sample A')).toBeInTheDocument();
  });

  it('Test 3: should open the rename dialog when clicking rename button', () => {
    render(<App />);
    
    // Ensure the Rename button is present for Job B (or step 2 of Job A)
    // Actually Job A step 2 has rename button
    const renameButton = screen.getByTestId('action-btn-2');
    expect(renameButton).toBeInTheDocument();
    
    // Click Rename
    fireEvent.click(renameButton);
    
    // Dialog should open
    const dialog = screen.getByTestId('rename-dialog');
    expect(dialog).toBeInTheDocument();
    
    // Check if the input field has the default name
    const input = screen.getByTestId('rename-input');
    expect(input.value).toBe('Job Name for Sample A');
  });

});
