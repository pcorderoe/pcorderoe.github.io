import { render, screen } from '@testing-library/react';
import Home from '../app/page';

describe('Home', () => {
  it('renders the headline', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', { name: /complex problems into reliable software/i, level: 1 })
    ).toBeInTheDocument();
  });

  it('introduces Patricio by name', () => {
    render(<Home />);
    expect(screen.getByRole('heading', { name: /patricio cordero/i, level: 2 })).toBeInTheDocument();
  });

  it('renders the email contact link', () => {
    render(<Home />);
    expect(screen.getByRole('link', { name: /email me/i })).toHaveAttribute(
      'href',
      'mailto:patricio@espejozen.cl'
    );
  });
});
