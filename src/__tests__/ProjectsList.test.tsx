import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import ListPage from '@/pages/ListPage';

function Wrapper({ children }: { children: React.ReactNode }) {
  return <BrowserRouter>{children}</BrowserRouter>;
}

describe('ProjectsList', () => {
  it('renders the list of projects', () => {
    const { getByRole, getByText } = render(<ListPage />, { wrapper: Wrapper });

    expect(getByRole('heading', { name: /projects/i })).toBeInTheDocument();
    expect(getByText('Website Redesign')).toBeInTheDocument();
    expect(getByText('Mobile App Development')).toBeInTheDocument();
  });

  it('filters projects based on search input', async () => {
    const user = userEvent.setup();
    const { getByRole, getByText, queryByText } = render(<ListPage />, { wrapper: Wrapper });

    const searchInput = getByRole('searchbox', { name: /search projects/i });
    await user.type(searchInput, 'website');

    expect(getByText('Website Redesign')).toBeInTheDocument();
    expect(queryByText('Mobile App Development')).not.toBeInTheDocument();
  });

  it('shows empty state when no projects match search', async () => {
    const user = userEvent.setup();
    const { getByRole, getByText } = render(<ListPage />, { wrapper: Wrapper });

    const searchInput = getByRole('searchbox', { name: /search projects/i });
    await user.type(searchInput, 'nonexistent project xyz');

    expect(getByText(/no projects found/i)).toBeInTheDocument();
    expect(getByText(/no projects match/i)).toBeInTheDocument();
    expect(getByText(/nonexistent project xyz/i)).toBeInTheDocument();
  });

  it('displays correct project count', () => {
    const { getByText } = render(<ListPage />, { wrapper: Wrapper });
    expect(getByText(/6 projects/i)).toBeInTheDocument();
  });

  it('project cards have proper accessibility attributes', () => {
    const { getAllByRole } = render(<ListPage />, { wrapper: Wrapper });

    const projectCards = getAllByRole('button').filter(card =>
      card.getAttribute('aria-label')?.includes('View details')
    );

    expect(projectCards.length).toBeGreaterThan(0);
    projectCards.forEach((card) => {
      expect(card).toHaveAttribute('aria-label');
      expect(card.getAttribute('aria-label')).toMatch(/View details for/);
    });
  });

  it('renders project details correctly', () => {
    const { getByRole, getByText, getAllByText } = render(<ListPage />, { wrapper: Wrapper });

    const projectCard = getByRole('button', { name: /view details for website redesign/i });

    expect(getByText('Website Redesign')).toBeInTheDocument();
    expect(getByText(/complete overhaul/i)).toBeInTheDocument();
    expect(getByText('65%')).toBeInTheDocument();
    expect(getAllByText(/Active/i).length).toBeGreaterThan(0);
  });
});
