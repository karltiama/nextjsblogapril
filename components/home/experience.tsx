import { Download } from "lucide-react";
import { siteConfig } from "@/config/site";
import { experience } from "@/content/experience";

export function Experience() {
	const resume = siteConfig.links.resume;
	return (
		<section id="experience" className="scroll-mt-20 px-5 pb-16 pt-12 sm:px-10 sm:pb-24 sm:pt-[72px]">
			<div className="mx-auto flex max-w-[1160px] flex-col gap-7">
				<div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
					<div className="flex flex-[1_1_520px] flex-col gap-2.5">
						<h2 className="m-0 text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-slate-50 sm:text-[44px]">
							Experience
						</h2>
						<p className="m-0 max-w-[620px] text-[17px] leading-relaxed text-zinc-400">
							Data pipelines since 2017, full-stack products since 2019, and now training the AI systems that write code.
						</p>
					</div>
					{resume && (
						<a
							href={resume}
							className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-blue-300 hover:text-blue-100">
							Full résumé
							<Download aria-hidden="true" className="h-[17px] w-[17px]" />
						</a>
					)}
				</div>
				<ol className="m-0 flex list-none flex-col p-0">
					{experience.map((entry) => (
						<li
							key={entry.title}
							className="flex flex-wrap gap-x-10 gap-y-2 border-t border-white/[0.09] py-7 last:border-b">
							<p className="m-0 mt-1 flex-[0_0_180px] text-sm leading-normal text-slate-400">{entry.dates}</p>
							<div className="flex min-w-0 flex-[1_1_560px] flex-col gap-3">
								<div className="flex flex-col gap-1">
									<h3 className="m-0 text-[22px] font-bold leading-[1.3] tracking-[-0.015em] text-slate-50">{entry.title}</h3>
									<p className="m-0 text-[15px] text-slate-300">
										{entry.org}
										{entry.detail && <span className="text-[#7b8aa3]"> · {entry.detail}</span>}
									</p>
								</div>
								<ul className="m-0 flex list-none flex-col gap-2 p-0 text-[15px] leading-[1.55] text-zinc-400">
									{entry.bullets.map((b) => (
										<li key={b} className="flex items-baseline gap-3">
											<span aria-hidden="true" className="h-1.5 w-1.5 flex-none -translate-y-0.5 rounded-full bg-blue-400" />
											{b}
										</li>
									))}
								</ul>
							</div>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
