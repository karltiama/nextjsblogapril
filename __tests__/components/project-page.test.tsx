import { render, screen } from "@testing-library/react";
import ProjectPage from "@/app/projects/[projectName]/page";

// Mock the entire projects data to avoid dependency issues
function getMockProjects() {
	return [
		{
			title: "Enduro Stats",
			description: "A fitness tracking app",
			imageSrc: "/test.png",
			altText: "Test alt",
			technologies: [],
			status: "Live" as const,
			featured: true,
			relatedBlogPosts: [
				{
					title: "Strava API Integration",
					slug: "strava-api",
					description: "Learn how I integrated the Strava API",
				},
				{
					title: "Enduro Stats Refactor",
					slug: "enduro-refactor",
					description: "The complete refactor of my fitness tracking app",
				},
			],
		},
		{
			title: "Reel Ratings",
			description: "A movie rating app",
			imageSrc: "/test2.png",
			altText: "Test alt 2",
			technologies: [],
			status: "Completed" as const,
			featured: false,
		},
	];
}

// Mock the projects import
jest.mock("@/content/projects/projectsDataV2", () => ({
	projectsV2: getMockProjects(),
}));

// Like the real notFound(), stop rendering by throwing
jest.mock("next/navigation", () => ({
	notFound: jest.fn(() => {
		throw new Error("NEXT_NOT_FOUND");
	}),
}));

// Mock next/image
jest.mock("next/image", () => ({
	__esModule: true,
	default: ({ src, alt, ...props }: any) => (
		<img src={src} alt={alt} {...props} />
	),
}));

// Mock next/link
jest.mock("next/link", () => ({
	__esModule: true,
	default: ({ href, children, ...props }: any) => (
		<a href={href} {...props}>
			{children}
		</a>
	),
}));

// ProjectPage is an async Server Component: await it, then render what it returns
async function renderProject(projectName: string) {
	render(await ProjectPage({ params: Promise.resolve({ projectName }) }));
}

describe("ProjectPage", () => {
	it("renders project details correctly", async () => {
		await renderProject("enduro-stats");

		expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Enduro Stats");
		expect(screen.getByText("A fitness tracking app")).toBeInTheDocument();
	});

	it("renders related blog posts when they exist", async () => {
		await renderProject("enduro-stats");

		expect(screen.getByText("Related Blog Posts:")).toBeInTheDocument();
		expect(screen.getByText("Strava API Integration")).toBeInTheDocument();
		expect(screen.getByText("Enduro Stats Refactor")).toBeInTheDocument();
		expect(screen.getByRole("link", { name: /Strava API Integration/ })).toHaveAttribute(
			"href",
			"/blog/strava-api"
		);
	});

	it("does not render related blog posts section when no related posts exist", async () => {
		await renderProject("reel-ratings");

		expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Reel Ratings");
		expect(screen.queryByText("Related Blog Posts:")).not.toBeInTheDocument();
	});

	it("calls notFound for an unknown project", async () => {
		await expect(
			ProjectPage({ params: Promise.resolve({ projectName: "no-such-project" }) })
		).rejects.toThrow("NEXT_NOT_FOUND");
	});
});
