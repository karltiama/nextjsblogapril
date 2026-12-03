import { render, screen } from '@testing-library/react';
import { CommentSection } from '@/components/comment-section';

// Giscus is a third-party widget; the mock exposes the props the component passes it
jest.mock('@giscus/react', () => {
	return function MockGiscus(props: Record<string, string>) {
		return (
			<div
				data-testid="giscus-comments"
				id={props.id}
				data-repo={props.repo}
				data-mapping={props.mapping}
				data-theme={props.theme}
			/>
		);
	};
});

describe('CommentSection', () => {
	const mockProps = {
		postSlug: '/blog/test-post',
		postTitle: 'Test Post Title'
	};

	it('renders the comments section with title', () => {
		render(<CommentSection {...mockProps} />);

		expect(screen.getByText('Comments')).toBeInTheDocument();
		expect(screen.getByText('Have thoughts on this post? Join the discussion below!')).toBeInTheDocument();
	});

	it('renders the Giscus component', () => {
		render(<CommentSection {...mockProps} />);

		expect(screen.getByTestId('giscus-comments')).toBeInTheDocument();
	});

	it('is the only #comments anchor on the page', () => {
		const { container } = render(<CommentSection {...mockProps} />);

		const anchors = container.querySelectorAll('[id="comments"]');
		expect(anchors).toHaveLength(1);
		expect(anchors[0].tagName).toBe('SECTION');
		expect(screen.getByText('Comments').closest('section')).toBe(anchors[0]);
	});

	it('loads this repo\'s discussions with the dark theme', () => {
		render(<CommentSection {...mockProps} />);

		const giscus = screen.getByTestId('giscus-comments');
		expect(giscus).toHaveAttribute('data-repo', 'karltiama/nextjsblogapril');
		expect(giscus).toHaveAttribute('data-mapping', 'pathname');
		// The site is dark-only, so comments must not follow the OS theme
		expect(giscus).toHaveAttribute('data-theme', 'transparent_dark');
	});
});
