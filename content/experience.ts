export interface ExperienceEntry {
	dates: string;
	title: string;
	org: string;
	/** Smaller, dimmer detail after the organisation (type of role, place). */
	detail?: string;
	bullets: string[];
}

/** Newest first. Shown on the homepage. */
export const experience: ExperienceEntry[] = [
	{
		dates: "2026 — Present",
		title: "AI Training & Evaluation, Software Engineering",
		org: "Handshake AI · Mercor",
		detail: "Contract, remote",
		bullets: [
			"Author containerized coding tasks with automated tests that verify AI solutions, and tune their difficulty against model pass rates.",
			"Evaluate AI coding responses side by side, with written, evidence-based judgments.",
			"Plan, record and validate narrated end-to-end engineering workflows that end in a finished deliverable, used to train AI agents.",
		],
	},
	{
		dates: "2019 — Present",
		title: "Full-stack developer",
		org: "Freelance",
		detail: "Self-employed, remote",
		bullets: [
			"Build client websites and my own products end to end, from the database and API to the interface.",
			"Shipped Court Context, Enduro Stats and Tiama Legacy, all three live.",
		],
	},
	{
		dates: "2017 — 2018",
		title: "Jr. ETL Developer",
		org: "RealTek Solutions",
		detail: "Healthcare client, Farmington Hills, MI",
		bullets: [
			"Built and validated ETL pipelines for healthcare data with Informatica PowerCenter, Python and SQL.",
			"Worked across XML, CSV and flat-file sources, with HIPAA-conscious data handling.",
		],
	},
];
