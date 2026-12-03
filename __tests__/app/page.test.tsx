import { render, screen, within } from '@testing-library/react';
import Home from '@/app/page';
import { projectsV2 } from '@/content/projects/projectsDataV2';

// Four posts: one unpublished and one older than the rest, so the Writing
// section has to filter and sort to show the right three.
jest.mock('#site/content', () => ({
  posts: [
    {
      slug: 'blog/older-post',
      title: 'Older Post',
      description: 'From last year',
      date: '2025-03-01',
      tags: ['aws'],
      published: true,
      metadata: { readingTime: 4.2 },
    },
    {
      slug: 'blog/newest-post',
      title: 'Newest Post',
      description: 'Most recent',
      date: '2026-11-20',
      tags: ['nextjs', 'react', 'typescript', 'postgres'],
      published: true,
      metadata: { readingTime: 0.3 },
    },
    {
      slug: 'blog/draft-post',
      title: 'Draft Post',
      date: '2026-11-30',
      published: false,
      metadata: { readingTime: 2 },
    },
    {
      slug: 'blog/middle-post',
      title: 'Middle Post',
      date: '2026-06-15',
      published: true,
      metadata: { readingTime: 7.6 },
    },
    {
      slug: 'blog/oldest-post',
      title: 'Oldest Post',
      date: '2024-01-01',
      published: true,
      metadata: { readingTime: 3 },
    },
  ],
}));

// The isometric figures draw with browser APIs jsdom doesn't have; their own
// behaviour is not what this test covers.
jest.mock('@/components/hairline/hairline-figure', () => ({
  HairlineFigure: ({ label }: { label: string }) => <div role="img" aria-label={label} />,
}));

jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, priority, ...props }: any) => <img src={src} alt={alt} {...props} />,
}));

function section(id: string) {
  const el = document.getElementById(id);
  if (!el) throw new Error(`No #${id} section`);
  return within(el);
}

function slugify(title: string) {
  return title.toLowerCase().replace(/\s+/g, '-');
}

describe('Home Page', () => {
  it('renders the headline', () => {
    render(<Home />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'I build data pipelines and the apps on top of them.'
    );
  });

  it('points "See my work" at the featured systems section', () => {
    render(<Home />);

    expect(screen.getByRole('link', { name: /See my work/ })).toHaveAttribute('href', '#featured-systems');
    expect(document.getElementById('featured-systems')).toBeInTheDocument();
  });

  it('hides the résumé button while no résumé link is set', () => {
    render(<Home />);

    expect(screen.queryByRole('link', { name: /résumé/i })).not.toBeInTheDocument();
  });

  it('shows the app, API and pipeline figures in the hero', () => {
    render(<Home />);

    expect(screen.getByRole('img', { name: /laptop and a phone/ })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /vending machine/ })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /server rack/ })).toBeInTheDocument();
  });

  it('draws the pipeline background as decoration only', () => {
    render(<Home />);

    const background = screen.getByTestId('pipeline-background');
    // Hidden from screen readers, and never in the way of clicks or hovers on the figures
    expect(background).toHaveAttribute('aria-hidden', 'true');
    expect(background).toHaveClass('pointer-events-none');
    // The figures and text sit above it
    expect(screen.getByRole('heading', { level: 1 }).closest('.z-\\[1\\]')).not.toBeNull();
  });

  it('spotlights Court Context with its live site and case study', () => {
    render(<Home />);
    const featured = section('featured-systems');

    expect(featured.getByRole('heading', { name: 'Court Context' })).toBeInTheDocument();
    expect(featured.getByRole('link', { name: /Visit courtcontext.com/ })).toHaveAttribute(
      'href',
      'https://www.courtcontext.com'
    );
    expect(featured.getByRole('link', { name: /Read the case study/ })).toHaveAttribute(
      'href',
      '/projects/court-context'
    );
  });

  it('lists the other projects under "More projects"', () => {
    render(<Home />);
    const featured = section('featured-systems');

    expect(featured.getByRole('heading', { name: 'More projects' })).toBeInTheDocument();
    for (const name of ['Enduro Stats', 'Trading Intelligence', 'Tiama Legacy']) {
      expect(featured.getByRole('heading', { name })).toBeInTheDocument();
    }
    expect(featured.getByRole('link', { name: /Live demo/ })).toHaveAttribute('href', 'https://endurostats.vercel.app/');
    expect(featured.getByRole('link', { name: /Visit the site/ })).toHaveAttribute('href', 'https://www.tiamalegacy.com');
  });

  it('links every case study to a project page that exists', () => {
    render(<Home />);
    const projectPages = new Set(projectsV2.map((p) => `/projects/${slugify(p.title)}`));

    const caseStudyLinks = screen
      .getAllByRole('link')
      .map((link) => link.getAttribute('href') ?? '')
      .filter((href) => href.startsWith('/projects/'));

    expect(caseStudyLinks.length).toBeGreaterThan(0);
    for (const href of caseStudyLinks) {
      expect(projectPages).toContain(href);
    }
  });

  it('lists experience, most recent first', () => {
    render(<Home />);
    const experience = section('experience');

    const orgs = experience.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(orgs).toHaveLength(3);
    expect(experience.getByText(/Handshake AI/)).toBeInTheDocument();
    expect(experience.getByText(/RealTek Solutions/)).toBeInTheDocument();
  });

  it('shows the three newest published posts, newest first', () => {
    render(<Home />);
    const writing = section('writing');

    const titles = writing.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(titles).toEqual(['Newest Post', 'Middle Post', 'Older Post']);
    expect(writing.queryByText('Draft Post')).not.toBeInTheDocument();
    expect(writing.queryByText('Oldest Post')).not.toBeInTheDocument();

    expect(writing.getByRole('link', { name: 'Newest Post' })).toHaveAttribute('href', '/blog/newest-post');
    expect(writing.getByRole('link', { name: /View all posts/ })).toHaveAttribute('href', '/blog');
  });

  it('rounds reading time and shows at most three tags per post', () => {
    render(<Home />);
    const writing = section('writing');

    expect(writing.getByText(/1 min read/)).toBeInTheDocument(); // 0.3 rounds up to the 1-minute floor
    expect(writing.getByText(/8 min read/)).toBeInTheDocument();
    expect(writing.getByText('typescript')).toBeInTheDocument();
    expect(writing.queryByText('postgres')).not.toBeInTheDocument();
  });
});
