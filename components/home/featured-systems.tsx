import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FigureWithCaption } from "./figure-caption";

const courtFacts = [
	"Scheduled ingestion with AWS Lambda + EventBridge, managed in Terraform",
	"Raw and analytics data layers, so every transform can be replayed",
	"A backtesting engine on S3 Parquet files and DuckDB",
];
const courtStack = ["Next.js", "TypeScript", "AWS Lambda", "EventBridge", "Terraform", "PostgreSQL", "DuckDB"];

type MoreProject = {
	title: string;
	status: "Live" | "In progress";
	icon: React.ReactNode;
	description: string;
	flow: string[];
	links: { label: string; href: string; external?: boolean }[];
	image?: { src: string; width: number; height: number; alt: string; caption: string };
};

const iconProps = {
	width: 20,
	height: 20,
	viewBox: "0 0 24 24",
	"aria-hidden": true,
	className: "fill-none stroke-blue-300 [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.8]",
} as const;

const enduro: MoreProject = {
	title: "Enduro Stats",
	status: "Live",
	icon: (
		<svg {...iconProps}>
			<path d="M3 12h4l3-7 4 14 3-7h4" />
		</svg>
	),
	description: "Fitness analytics that extends Strava: activity history, trends and training load, without a subscription.",
	flow: ["Strava API", "Supabase (Postgres)", "Next.js + React Query"],
	links: [
		{ label: "Live demo ↗", href: "https://endurostats.vercel.app/", external: true },
		{ label: "Case study →", href: "/projects/enduro-stats-v2" },
	],
	image: {
		src: "/performance-trends.png",
		width: 1163,
		height: 692,
		alt: "Enduro Stats Performance Analytics screen: a historical pace trend chart over twelve weeks, with weeks, activities, distance and time totals",
		caption: "Historical trends in the live app",
	},
};

const smaller: MoreProject[] = [
	{
		title: "Trading Intelligence",
		status: "In progress",
		icon: (
			<svg {...iconProps}>
				<path d="M8 3v4M8 15v6M16 4v7M16 17v3" />
				<rect x="5" y="7" width="6" height="8" rx="1" />
				<rect x="13" y="11" width="6" height="6" rx="1" />
			</svg>
		),
		description: "A read-only market dashboard: a NestJS API over Alpaca market data, with PostgreSQL and Prisma underneath.",
		flow: ["Alpaca market data", "NestJS API", "PostgreSQL + Prisma", "Next.js dashboard"],
		links: [{ label: "Read the write-up →", href: "/blog/trading-intelligence-platform" }],
	},
	{
		title: "Tiama Legacy",
		status: "Live",
		icon: (
			<svg {...iconProps}>
				<path d="M3 11 12 4l9 7" />
				<path d="M5 10v10h14V10" />
				<path d="M10 20v-6h4v6" />
			</svg>
		),
		description:
			"A lodging site for a family rest house in the Philippines: a contact form that lands in Supabase and emails the hosts, and a moderated memorial wall with private photo uploads. Online booking is next.",
		flow: ["Contact form", "API route (rate-limited)", "Supabase (Postgres)", "Resend", "Hosts' inboxes"],
		links: [
			{ label: "Visit the site ↗", href: "https://www.tiamalegacy.com", external: true },
			{ label: "Case study →", href: "/projects/tiama-legacy" },
		],
	},
];

function StatusBadge({ status }: { status: MoreProject["status"] }) {
	return status === "Live" ? (
		<span className="whitespace-nowrap rounded-full border border-blue-400/35 px-2.5 py-[3px] text-xs font-semibold text-blue-100">Live</span>
	) : (
		<span className="whitespace-nowrap rounded-full border border-white/[0.14] px-2.5 py-[3px] text-xs font-semibold text-slate-300">
			In progress
		</span>
	);
}

function Flow({ nodes }: { nodes: string[] }) {
	return (
		<p
			aria-label={`Data flow: ${nodes.join(" to ")}`}
			className="m-0 flex flex-wrap items-center gap-x-2 gap-y-1.5 font-mono text-[12.5px] leading-snug text-slate-300">
			{nodes.map((node, i) => (
				// Each step keeps its arrow, so a wrapped line always ends on "→", never starts with one.
				<span key={node} className="inline-flex items-center gap-2 whitespace-nowrap">
					<span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-[3px]">{node}</span>
					{i < nodes.length - 1 && (
						<span aria-hidden="true" className="text-blue-400">
							→
						</span>
					)}
				</span>
			))}
		</p>
	);
}

function ProjectLinks({ links }: { links: MoreProject["links"] }) {
	return (
		<div className="flex flex-wrap gap-x-[18px] gap-y-1 text-sm font-semibold">
			{links.map((link, i) => {
				const cls = `inline-flex min-h-11 items-center no-underline transition-colors ${
					i === 0 ? "text-blue-300 group-hover:text-blue-100" : "text-slate-300 hover:text-white"
				}`;
				return link.external ? (
					<a key={link.href} href={link.href} target="_blank" rel="noreferrer" className={cls}>
						{link.label}
					</a>
				) : (
					<Link key={link.href} href={link.href} className={cls}>
						{link.label}
					</Link>
				);
			})}
		</div>
	);
}

function CardHeader({ project }: { project: MoreProject }) {
	return (
		<div className="flex items-center gap-3">
			<span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-[10px] border border-blue-400/25 bg-blue-400/[0.08]">
				{project.icon}
			</span>
			<h4 className="m-0 flex-auto text-xl font-bold text-slate-50">{project.title}</h4>
			<StatusBadge status={project.status} />
		</div>
	);
}

const card = "group rounded-[18px] border border-white/[0.08] bg-[#0c0d13] transition-colors duration-200 hover:border-blue-400/50";

export function FeaturedSystems() {
	return (
		<section id="featured-systems" className="scroll-mt-20 px-5 pb-16 pt-12 sm:px-10 sm:pb-24 sm:pt-[72px]">
			<div className="mx-auto flex max-w-[1160px] flex-col gap-8">
				<div className="flex flex-col gap-2.5">
					<h2 className="m-0 text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-slate-50 sm:text-[44px]">
						Featured Systems
					</h2>
					<p className="m-0 max-w-[620px] text-[17px] leading-relaxed text-zinc-400">
						Real systems I&apos;ve built and run, from the data pipeline to the screen.
					</p>
				</div>

				<article className="flex flex-wrap items-center gap-11 rounded-[22px] border border-blue-400/[0.22] bg-[#0c0d13] p-6 sm:p-9">
					<FigureWithCaption
						name="Court"
						label="A half basketball court whose floor is a shot chart; the pillars rise around the pointer"
						hint="hover the court"
						intensity={0.6}
						play
						plate="#0c0d13"
						className="mx-auto w-full min-w-0 max-w-[560px] flex-[1_1_500px]"
					/>
					<div className="flex min-w-0 flex-[1_1_420px] flex-col items-start gap-[18px]">
						<div className="flex flex-wrap gap-2">
							<span className="inline-flex items-center gap-2 rounded-full border border-blue-400/35 bg-blue-400/10 py-[5px] pl-2.5 pr-3 text-[13px] font-semibold text-blue-100">
								<span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-blue-400 shadow-[0_0_0_3px_rgba(96,165,250,0.2)]" />
								Live
							</span>
							<span className="rounded-full border border-white/10 px-3 py-[5px] text-[13px] text-slate-300">Most recent</span>
						</div>
						<h3 className="m-0 text-[34px] font-extrabold leading-[1.05] tracking-[-0.03em] text-slate-50 sm:text-[40px]">
							Court Context
						</h3>
						<p className="m-0 text-base leading-[1.65] text-zinc-400">
							An NBA analytics platform for researching player props, parlays, players and games. A custom backend pipeline
							ingests sports data, shapes it into clean datasets, and runs projection models against market odds.
						</p>
						<ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-normal text-slate-200">
							{courtFacts.map((fact) => (
								<li key={fact} className="flex items-baseline gap-3">
									<span aria-hidden="true" className="h-1.5 w-1.5 flex-none -translate-y-0.5 rounded-full bg-blue-400" />
									{fact}
								</li>
							))}
						</ul>
						<div className="flex flex-wrap gap-2">
							{courtStack.map((t) => (
								<span key={t} className="rounded-lg bg-white/[0.06] px-[11px] py-[5px] text-[13px] text-slate-300">
									{t}
								</span>
							))}
						</div>
						<div className="mt-0.5 flex flex-wrap gap-3">
							<a
								href="https://www.courtcontext.com"
								target="_blank"
								rel="noreferrer"
								className="inline-flex h-[46px] items-center gap-2 rounded-[10px] bg-blue-400 px-5 text-[15px] font-semibold text-[#0a0a0f] transition-colors hover:bg-blue-300">
								Visit courtcontext.com
								<ArrowUpRight aria-hidden="true" className="h-4 w-4" />
							</a>
							<Link
								href="/projects/court-context"
								className="inline-flex h-[46px] items-center gap-2 rounded-[10px] border border-blue-400/45 px-[18px] text-[15px] font-semibold text-blue-100 transition-colors hover:border-blue-300">
								Read the case study
								<ArrowRight aria-hidden="true" className="h-[17px] w-[17px]" />
							</Link>
						</div>
						<figure className="m-0 mt-1.5 flex w-full max-w-[481px] flex-col gap-2">
							<Image
								src="/court-context-matchups.png"
								width={481}
								height={168}
								alt="Court Context's live site: sample matchup cards with spreads, totals and moneylines"
								className="block h-auto w-full rounded-xl border border-white/[0.12]"
							/>
							<figcaption className="text-[13px] text-slate-400">The live product: sample matchups on courtcontext.com</figcaption>
						</figure>
					</div>
				</article>

				<h3 className="m-0 mt-6 text-[22px] font-bold tracking-[-0.015em] text-slate-100">More projects</h3>

				<article className={`${card} flex flex-wrap items-center gap-x-10 gap-y-7 p-6 sm:p-7`}>
					<div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5">
						<CardHeader project={enduro} />
						<p className="m-0 text-[15px] leading-relaxed text-zinc-400">{enduro.description}</p>
						<Flow nodes={enduro.flow} />
						<ProjectLinks links={enduro.links} />
					</div>
					{enduro.image && (
						<figure className="m-0 flex min-w-0 flex-[1_1_440px] flex-col gap-2">
							<Image
								src={enduro.image.src}
								width={enduro.image.width}
								height={enduro.image.height}
								alt={enduro.image.alt}
								className="block h-auto w-full rounded-xl border border-white/[0.12]"
							/>
							<figcaption className="text-[13px] text-slate-400">{enduro.image.caption}</figcaption>
						</figure>
					)}
				</article>

				<div className="flex flex-wrap gap-5">
					{smaller.map((project) => (
						<article key={project.title} className={`${card} flex min-w-0 flex-[1_1_360px] flex-col gap-3.5 p-6`}>
							<CardHeader project={project} />
							<p className="m-0 text-[15px] leading-relaxed text-zinc-400">{project.description}</p>
							<Flow nodes={project.flow} />
							<div className="mt-auto">
								<ProjectLinks links={project.links} />
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
