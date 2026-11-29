import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders the main experience', () => {
    render(<App />);
    expect(screen.getByText(/Make any paragraph easier to remember/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Generate micro-lesson/i })).toBeInTheDocument();
    expect(screen.getByText(/1. Key idea/i)).toBeInTheDocument();
  });
});
