import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import About from './components/About';

describe('About', () => {
  it('shows the current role', () => {
    render(
      <MemoryRouter>
        <About />
      </MemoryRouter>,
    );
    expect(screen.getAllByText(/Head of Cloud Infrastructure/i).length).toBeGreaterThan(0);
  });
});
