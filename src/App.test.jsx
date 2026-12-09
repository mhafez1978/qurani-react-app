import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App.jsx';

test('renders the app header and content', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /quraani/i })).toBeInTheDocument();
  expect(screen.getByText(/Step 1 : Select A Reciter/i)).toBeInTheDocument();
});
