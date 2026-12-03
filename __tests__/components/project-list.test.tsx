import { render, screen } from '@testing-library/react';
import ProjectList from '@/components/project-list';

// ProjectList reads projectsV2 and shows only featured projects. The fixtures
// live inside the factory because jest.mock is hoisted above everything else.
jest.mock('@/content/projects/projectsDataV2', () => ({
  projectsV2: [
    {
      title: 'Enduro Stats V2',
      description: 'A full-stack fitness analytics platform built on Strava data.',
      imageSrc: '/strava3.png',
      altText: 'Enduro Stats V2 project screenshot',
      technologies: [],
      liveLink: 'https://enduro-stats.vercel.app',
      githubRepo: 'https://github.com/karltiama/endurorevamp',
      status: 'Live',
      featured: true,
    },
    {
      title: 'Court Context',
      description: 'An NBA analytics platform.',
      imageSrc: '/court-context.png',
      altText: 'Court Context screenshot',
      technologies: [],
      liveLink: 'https://courtcontext.com',
      status: 'Live',
      featured: true,
    },
    {
      title: 'Reel Ratings',
      description: 'Reel Ratings is a movie rating app that allows users to rate and review movies.',
      imageSrc: '/reelratings.png',
      altText: 'Reel Ratings screenshot',
      technologies: [],
      githubRepo: 'https://github.com/karltiama/movieapp',
      status: 'Completed',
      featured: false,
    },
  ],
}));

// Mock next/image
jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, fill, priority, ...props }: any) => (
    <img src={src} alt={alt} {...props} />
  ),
}));

// Mock next/link
jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ href, children, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe('ProjectList', () => {
  it('renders only featured projects', () => {
    render(<ProjectList />);

    expect(screen.getByRole('heading', { name: 'Enduro Stats V2' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Court Context' })).toBeInTheDocument();
    expect(screen.queryByText('Reel Ratings')).not.toBeInTheDocument();
  });

  it('displays project descriptions and screenshots', () => {
    render(<ProjectList />);

    expect(screen.getByText(/A full-stack fitness analytics platform/)).toBeInTheDocument();
    expect(screen.getByText('An NBA analytics platform.')).toBeInTheDocument();
    expect(screen.getByAltText('Enduro Stats V2 project screenshot')).toBeInTheDocument();
  });

  it('links each project to its case study', () => {
    render(<ProjectList />);

    const caseStudies = screen.getAllByRole('link', { name: /Explore Case Study/ });
    expect(caseStudies.map((link) => link.getAttribute('href'))).toEqual([
      '/projects/enduro-stats-v2',
      '/projects/court-context',
    ]);
  });

  it('shows live demo and source links only when a project has them', () => {
    render(<ProjectList />);

    const demos = screen.getAllByRole('link', { name: /Live Demo/ });
    expect(demos.map((link) => link.getAttribute('href'))).toEqual([
      'https://enduro-stats.vercel.app',
      'https://courtcontext.com',
    ]);

    // Court Context has no githubRepo, so only Enduro Stats V2 shows "Source"
    const sources = screen.getAllByRole('link', { name: /Source/ });
    expect(sources).toHaveLength(1);
    expect(sources[0]).toHaveAttribute('href', 'https://github.com/karltiama/endurorevamp');
  });
});
