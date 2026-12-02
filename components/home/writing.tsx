import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { posts } from "#site/content";
import { sortPosts } from "@/components/lib/utils";
import { DraftFigure } from "./draft-figure";

function shortDate(iso: string) {
	return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export function Writing() {
	const latest = sortPosts(posts.filter((p) => p.published)).slice(0, 3);
	return (
		<section id="writing" className="scroll-mt-20 px-5 pb-16 pt-12 sm:px-10 sm:pb-24 sm:pt-[72px]">
			<div className="mx-auto flex max-w-[1120px] flex-col gap-10">
				<div className="flex flex-wrap items-center gap-x-14 gap-y-8">
					<div className="flex-[0_1_440px]">
						<DraftFigure />
					</div>
					<div className="flex min-w-0 flex-[1_1_460px] flex-col gap-3.5">
						<span className="font-mono text-xs uppercase tracking-[0.08em] text-blue-400">Writing</span>
						<h2 className="m-0 text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-slate-50 sm:text-[44px]">
							Writing &amp; Thinking
						</h2>
						<p className="m-0 max-w-[560px] text-[17px] leading-relaxed text-zinc-400">
							After shipping systems, I document how they work: the architecture, the trade-offs, and the mental models that
							turn complexity into clear decisions.
						</p>
						<Link
							href="/blog"
							className="inline-flex min-h-11 items-center gap-2 self-start text-[15px] font-semibold text-blue-300 hover:text-blue-100">
							View all posts
							<ArrowRight aria-hidden="true" className="h-[17px] w-[17px]" />
						</Link>
					</div>
				</div>
				<div className="flex flex-col">
					{latest.map((post) => (
						<article
							key={post.slug}
							className="flex flex-wrap gap-x-10 gap-y-2 border-t border-white/[0.09] py-[26px] last:border-b">
							<p className="m-0 mt-1 flex-[0_0_170px] text-[13px] leading-normal text-slate-400">
								{shortDate(post.date)}
								<br />
								{Math.max(1, Math.round(post.metadata.readingTime))} min read
							</p>
							<div className="flex min-w-0 flex-[1_1_520px] flex-col gap-2.5">
								<h3 className="m-0 text-[22px] font-bold leading-[1.3] tracking-[-0.015em]">
									<Link href={`/${post.slug}`} className="text-slate-50 no-underline hover:text-blue-300">
										{post.title}
									</Link>
								</h3>
								{post.description && <p className="m-0 text-[15px] leading-[1.65] text-zinc-400">{post.description}</p>}
								{post.tags && post.tags.length > 0 && (
									<div className="flex flex-wrap items-center gap-1.5">
										{post.tags.slice(0, 3).map((tag) => (
											<span key={tag} className="rounded-[7px] bg-white/[0.06] px-[9px] py-1 text-xs text-slate-300">
												{tag}
											</span>
										))}
									</div>
								)}
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
