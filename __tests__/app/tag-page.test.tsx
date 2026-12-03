import { render, screen } from '@testing-library/react';
import TagPage, { generateStaticParams } from '@/app/tags/[tag]/page';
import TagsPage from '@/app/tags/page';

// Two published posts and a newer draft that shares the "aws" tag and has a
// tag of its own. The draft must never show up anywhere.
jest.mock('#site/content', () => ({
  posts: [
    {
      slug: 'blog/aws-certification',
      title: 'AWS Certification',
      date: '2024-11-05',
      tags: ['aws'],
      published: true,
    },
    {
      slug: 'blog/building-in-public',
      title: 'Building in Public',
      date: '2026-02-08',
      tags: ['aws', 'building in public'],
      published: true,
    },
    {
      slug: 'blog/secret-draft',
      title: 'Secret Draft',
      description: 'Not ready yet',
      date: '2026-11-30',
      tags: ['aws', 'pokemon'],
      published: false,
    },
  ],
}));

jest.mock('next/navigation', () => ({
  notFound: jest.fn(() => {
    throw new Error('NEXT_NOT_FOUND');
  }),
}));

async function renderTag(tag: string) {
  render(await TagPage({ params: Promise.resolve({ tag }) }));
}

describe('Tag pages', () => {
  it('lists only published posts for a tag, newest first', async () => {
    await renderTag('aws');

    const titles = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(titles).toEqual(['Building in Public', 'AWS Certification']);
    expect(screen.queryByText('Secret Draft')).not.toBeInTheDocument();
  });

  it('counts only published posts in the tag strip', async () => {
    await renderTag('aws');

    expect(screen.getByRole('link', { name: 'aws (2)' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /pokemon/ })).not.toBeInTheDocument();
  });

  it('has no page for a tag that only drafts use', async () => {
    await expect(TagPage({ params: Promise.resolve({ tag: 'pokemon' }) })).rejects.toThrow('NEXT_NOT_FOUND');
    expect(generateStaticParams()).toEqual([{ tag: 'aws' }, { tag: 'building-in-public' }]);
  });

  it('leaves draft-only tags off the full tag list', async () => {
    render(await TagsPage());

    expect(screen.getByRole('link', { name: 'aws (2)' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'building in public (1)' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /pokemon/ })).not.toBeInTheDocument();
  });
});
