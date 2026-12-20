import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';

describe('Nexus App', () => {
  it('renders the hero title and eyebrow', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'THE NEXUS' })).toBeInTheDocument();
    expect(screen.getByText('Modular Compute Systems')).toBeInTheDocument();
  });

  it('renders all four stacked cards', () => {
    const { container } = render(<App />);
    expect(container.querySelectorAll('.zcard')).toHaveLength(4);
  });

  it('shows the telemetry stats on the macro card', () => {
    render(<App />);
    expect(screen.getByText('NODE / NX-07 TELEMETRY')).toBeInTheDocument();
    expect(screen.getByText('98.4%')).toBeInTheDocument();
  });

  it('renders the footer credit link safely', () => {
    render(<App />);
    const link = screen.getByRole('link', { name: 'TEMPLATEMO' });
    expect(link).toHaveAttribute('href', 'https://templatemo.com');
    expect(link.getAttribute('rel')).toContain('noopener');
  });
});

describe('Accordion', () => {
  it('has four collapsed slices initially', () => {
    render(<App />);
    const slices = screen.getAllByRole('button', { expanded: false }).filter((b) => b.classList.contains('slice'));
    expect(slices).toHaveLength(4);
  });

  it('expands a slice on click and collapses it on second click', async () => {
    const user = userEvent.setup();
    render(<App />);
    const slice = screen.getByRole('button', { name: /Core Array/i });
    await user.click(slice);
    expect(slice).toHaveAttribute('aria-expanded', 'true');
    expect(slice).toHaveClass('active');
    await user.click(slice);
    expect(slice).toHaveAttribute('aria-expanded', 'false');
  });

  it('keeps only one slice open at a time', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);
    await user.click(screen.getByRole('button', { name: /Core Array/i }));
    await user.click(screen.getByRole('button', { name: /Power Grid/i }));
    expect(container.querySelectorAll('.slice.active')).toHaveLength(1);
    expect(screen.getByRole('button', { name: /Power Grid/i })).toHaveAttribute('aria-expanded', 'true');
  });
});

describe('Matrix tabs', () => {
  it('starts on CORE with the matching caption', () => {
    render(<App />);
    expect(screen.getByRole('tab', { name: /CORE/ })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('FIG. 01 / CORE FRAME')).toBeInTheDocument();
  });

  it('switches tab, caption and image when a tab is clicked', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);
    await user.click(screen.getByRole('tab', { name: /FLUIDICS/ }));
    expect(screen.getByRole('tab', { name: /FLUIDICS/ })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: /CORE/ })).toHaveAttribute('aria-selected', 'false');
    expect(screen.getByText('FIG. 02 / FLUIDICS MANIFOLD')).toBeInTheDocument();
    expect(container.querySelector('.matrix-img.active')).toHaveAttribute('data-panel', 'fluidics');
  });
});

describe('HUD navigation', () => {
  it('shows 000% progress and disables the previous button at the top', () => {
    render(<App />);
    expect(screen.getByText('000%')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Previous section' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Next section' })).toBeEnabled();
  });

  it('scrolls one viewport down when Next is clicked', async () => {
    const user = userEvent.setup();
    window.scrollTo.mockClear();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Next section' }));
    expect(window.scrollTo).toHaveBeenCalledWith({ top: window.innerHeight, behavior: 'smooth' });
  });
});
