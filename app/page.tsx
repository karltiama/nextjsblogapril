import { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { FeaturedSystems } from "@/components/home/featured-systems";
import { Experience } from "@/components/home/experience";
import { Writing } from "@/components/home/writing";

export const metadata: Metadata = {
	title: "Karl Tiama — Full-stack developer: data pipelines and the apps on top of them",
	description:
		"Full-stack developer building data pipelines and the apps on top of them: Next.js and TypeScript on the front, AWS Lambda, EventBridge, Terraform, PostgreSQL and DuckDB underneath. Open to remote roles.",
};

export default function Home() {
	return (
		<div className="relative text-slate-200">
			<Hero />
			<FeaturedSystems />
			<Experience />
			<Writing />
		</div>
	);
}
