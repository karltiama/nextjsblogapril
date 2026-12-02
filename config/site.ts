export const siteConfig = {
	name: "Karl Tiama - Full-Stack Developer",
	url: "https://karltiama.dev",
	description: "Full-stack developer building data pipelines and the apps on top of them: Next.js and TypeScript on the front, AWS Lambda, EventBridge, Terraform, PostgreSQL and DuckDB underneath.",
	author: "Karl",
	keywords: ["Full-Stack Developer", "React", "Next.js", "TypeScript", "Web Development", "Software Engineer"],
	links: {
		twitter: "https://x.com/KodeWithKarl",
		linkedin: "https://linkedin.com/in/karltiama",
		strava: "https://www.strava.com/athletes/120103378",
		github: "https://github.com/karltiama",
		personalSite: "https://karltiama.dev",
		email: "karl@karltiama.dev",
		/** Link to your résumé (e.g. "/karl-tiama-resume.pdf" in public/). Empty hides the résumé buttons. */
		resume: "",
	},
	creator: "Karl Tiama",
	openGraph: {
		type: "website",
		locale: "en_US",
		title: "Karl Tiama - Full-Stack Developer",
		description: "Full-stack developer building data pipelines and the apps on top of them.",
		siteName: "Karl Tiama Portfolio",
	},
};

export type SiteConfig = typeof siteConfig;
