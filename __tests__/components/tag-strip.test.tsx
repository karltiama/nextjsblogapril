import { render, screen } from '@testing-library/react';
import { TagStrip } from '@/components/tag-strip';

const tags = {
  nextjs: 6,
  aws: 2,
  typescript: 3,
  duckdb: 1,
  'react query': 1,
};

function tagLinks() {
  return screen
    .getAllByRole('link')
    .filter((link) => link.getAttribute('href')?.startsWith('/tags/'))
    .map((link) => link.textContent?.trim());
}

describe('TagStrip', () => {
  it('shows only tags shared by two or more posts, most used first', () => {
    render(<TagStrip tags={tags} />);

    expect(tagLinks()).toEqual(['nextjs (6)', 'typescript (3)', 'aws (2)']);
  });

  it('links to the full tag list when some tags are left out', () => {
    render(<TagStrip tags={tags} />);

    expect(screen.getByRole('link', { name: /All tags/ })).toHaveAttribute('href', '/tags');
  });

  it('omits the "All tags" link when every tag is shown', () => {
    render(<TagStrip tags={{ nextjs: 6, aws: 2 }} />);

    expect(screen.queryByRole('link', { name: /All tags/ })).not.toBeInTheDocument();
  });

  it('always shows the tag being viewed, even if only one post uses it', () => {
    render(<TagStrip tags={tags} currentSlug="react-query" />);

    expect(tagLinks()).toContain('react query (1)');
    expect(tagLinks()).not.toContain('duckdb (1)');
    expect(screen.getByRole('link', { name: 'react query (1)' })).toHaveAttribute('href', '/tags/react-query');
  });

  it('renders nothing when there are no tags', () => {
    const { container } = render(<TagStrip tags={{}} />);

    expect(container).toBeEmptyDOMElement();
  });
});
