import Link from "next/link";
import { ArrowRight, Code2, Download, Mail, UserRound } from "lucide-react";
import { siteConfig } from "@/config/site";
import { StackRows } from "./stack-rows";
import { PipelineBackground } from "./pipeline-background";

export function Hero() {
	const resume = siteConfig.links.resume;
	return (
		<section className="flex items-center lg:min-h-[calc(100dvh-3.5rem)]">
			<div className="relative mx-auto flex w-full max-w-[1240px] flex-wrap items-center justify-between gap-10 px-5 pb-14 pt-10 sm:px-10">
				<PipelineBackground />
				<div className="relative z-[1] flex max-w-[560px] flex-[1_1_460px] flex-col items-start gap-6">
					<p className="m-0 inline-flex items-center gap-2.5 rounded-full border border-blue-400/30 bg-blue-400/[0.08] py-[7px] pl-3 pr-3.5 text-sm leading-5 text-slate-300">
						<span aria-hidden="true" className="h-2 w-2 flex-none rounded-full bg-blue-400 shadow-[0_0_0_4px_rgba(96,165,250,0.18)]" />
						<span>
							<strong className="font-semibold text-slate-50">Karl Tiama</strong> · Full-stack developer · Open to remote roles
						</span>
					</p>
					<h1 className="m-0 text-[40px] font-extrabold leading-[1.06] tracking-[-0.035em] text-slate-50 [text-wrap:balance] sm:text-[56px]">
						I build <span className="text-blue-400">data pipelines</span> and the apps on top of them.
					</h1>
					<p className="m-0 max-w-[520px] text-lg leading-relaxed text-zinc-400">
						Most recently:{" "}
						<Link
							href="/projects/court-context"
							className="text-slate-200 underline decoration-blue-400/60 underline-offset-4 hover:text-white">
							Court Context
						</Link>
						, an NBA analytics platform with Lambda + EventBridge ingestion, Terraform-managed infrastructure and a DuckDB
						backtesting layer.
					</p>
					<div className="mt-1 flex flex-wrap gap-3">
						<a
							href="#featured-systems"
							className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-blue-400 px-[22px] text-base font-semibold text-[#0a0a0f] transition-colors hover:bg-blue-300">
							See my work
							<ArrowRight aria-hidden="true" className="h-[18px] w-[18px]" />
						</a>
						{resume && (
							<a
								href={resume}
								className="inline-flex h-12 items-center gap-2 rounded-[10px] border border-blue-400/45 bg-[#0a0a0f]/60 px-5 text-base font-semibold text-blue-100 transition-colors hover:border-blue-300">
								Résumé
								<Download aria-hidden="true" className="h-[18px] w-[18px]" />
							</a>
						)}
					</div>
					<div className="flex flex-wrap gap-x-[22px] text-[15px]">
						<a
							href={siteConfig.links.github}
							target="_blank"
							rel="noreferrer"
							className="inline-flex min-h-11 items-center gap-2 text-slate-300 hover:text-white">
							<Code2 aria-hidden="true" className="h-[17px] w-[17px] text-blue-400" />
							GitHub
						</a>
						<a
							href={siteConfig.links.linkedin}
							target="_blank"
							rel="noreferrer"
							className="inline-flex min-h-11 items-center gap-2 text-slate-300 hover:text-white">
							<UserRound aria-hidden="true" className="h-[17px] w-[17px] text-blue-400" />
							LinkedIn
						</a>
						<a
							href={`mailto:${siteConfig.links.email}`}
							className="inline-flex min-h-11 items-center gap-2 text-slate-300 hover:text-white">
							<Mail aria-hidden="true" className="h-[17px] w-[17px] text-blue-400" />
							{siteConfig.links.email}
						</a>
					</div>
				</div>
				<div className="relative z-[1] min-w-0 flex-[0_1_600px]">
					<StackRows />
				</div>
			</div>
		</section>
	);
}
