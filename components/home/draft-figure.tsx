"use client";

import { useEffect, useRef, useState } from "react";
import { HairlineFigure } from "@/components/hairline/hairline-figure";

const stages = ["sketch", "draft", "model"] as const;

/** The notebook figure, with "sketch → draft → model" underneath; the stage the pointer is on lights up. */
export function DraftFigure() {
	const [stage, setStage] = useState("rest");
	const next = useRef("rest");
	const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
	useEffect(() => () => {
		if (timer.current) clearTimeout(timer.current);
	}, []);
	const onRead = (t: string) => {
		next.current = t || "rest";
		if (timer.current) return;
		timer.current = setTimeout(() => {
			timer.current = null;
			setStage(next.current);
		}, 80);
	};
	const color = (s: string) => (stage === s ? "text-blue-300" : stage === "rest" ? "text-slate-500" : "text-[#3f4a5c]");
	return (
		<figure className="m-0 flex w-full max-w-[440px] flex-col gap-2.5 rounded-[18px] border border-white/[0.08] bg-[#0c0d13] px-3.5 pb-4 pt-3.5">
			<HairlineFigure
				name="Draft"
				label="An open notebook: notes on the left page, a pencil sketch of a small system on the right; moving across it builds the sketch into solid blocks"
				intensity={0.5}
				plate="#0c0d13"
				onRead={onRead}
			/>
			<figcaption className="flex items-center justify-center gap-2.5 font-mono text-xs uppercase tracking-[0.08em]">
				{stages.map((s, i) => (
					<span key={s} className="contents">
						{i > 0 && (
							<span aria-hidden="true" className="text-slate-700">
								→
							</span>
						)}
						<span className={`transition-colors duration-200 ${color(s)}`}>{s}</span>
					</span>
				))}
			</figcaption>
		</figure>
	);
}
