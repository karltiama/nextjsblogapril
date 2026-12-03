import { render, screen } from '@testing-library/react';
import { PostItem } from '@/components/post-item';

// Mock Next.js Link component
jest.mock('next/link', () => {
  return ({ children, href, className }: any) => (
    <a href={href} className={className}>
      {children}
    </a>
  );
});

describe('PostItem', () => {
  // Velite slugs have no leading slash
  const mockProps = {
    slug: 'blog/test-post',
    title: 'Test Blog Post Title',
    description: 'This is a test description for the blog post.',
    date: '2024-01-15',
    tags: ['react', 'testing'],
  };

  it('renders all post information correctly', () => {
    render(<PostItem {...mockProps} />);

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Test Blog Post Title');
    expect(screen.getByText('This is a test description for the blog post.')).toBeInTheDocument();
    expect(screen.getByText('react')).toBeInTheDocument();
    expect(screen.getByText('testing')).toBeInTheDocument();
    expect(screen.getByText('Read More →')).toBeInTheDocument();
    expect(screen.getByRole('article').querySelector('time')).toHaveAttribute('datetime', '2024-01-15');
  });

  it('lets long titles wrap instead of overflowing on mobile', () => {
    render(
      <PostItem
        {...mockProps}
        title="This is a Very Long Blog Post Title That Should Break Properly on Mobile Devices Without Causing Horizontal Overflow Issues"
      />
    );

    const titleLink = screen.getByRole('link', { name: /This is a Very Long Blog Post Title/ });
    expect(titleLink).toHaveClass('break-words');
  });

  it('renders without optional props', () => {
    render(<PostItem slug="blog/minimal-post" title="Minimal Post" date="2024-01-15" />);

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Minimal Post');
    expect(screen.queryByText('react')).not.toBeInTheDocument();
    expect(screen.queryByText('This is a test description')).not.toBeInTheDocument();
  });

  it('links the title and "Read More" to the absolute post URL', () => {
    render(<PostItem {...mockProps} />);

    // A relative href ("blog/test-post") would resolve to /tags/<tag>/blog/test-post on tag pages
    expect(screen.getByRole('link', { name: 'Test Blog Post Title' })).toHaveAttribute('href', '/blog/test-post');
    expect(screen.getByRole('link', { name: 'Read More →' })).toHaveAttribute('href', '/blog/test-post');
  });

  it('shows at most three tags on the card', () => {
    render(<PostItem {...mockProps} tags={['backend', 'system design', 'markets', 'nextjs', 'nestjs']} />);

    expect(screen.getByText('backend')).toBeInTheDocument();
    expect(screen.getByText('markets')).toBeInTheDocument();
    expect(screen.queryByText('nextjs')).not.toBeInTheDocument();
    expect(screen.queryByText('nestjs')).not.toBeInTheDocument();
  });

  it('does not double the slash when a slug already starts with one', () => {
    render(<PostItem {...mockProps} slug="/blog/test-post" />);

    expect(screen.getByRole('link', { name: 'Test Blog Post Title' })).toHaveAttribute('href', '/blog/test-post');
    expect(screen.getByRole('link', { name: 'Read More →' })).toHaveAttribute('href', '/blog/test-post');
  });
});
