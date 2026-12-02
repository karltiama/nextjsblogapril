"use client";

import { useEffect, useRef, useState } from "react";
import { HairlineFigure, type FigureName } from "@/components/hairline/hairline-figure";

type Row = {
	n: string;
	layer: string;
	figure: FigureName;
	label: string;
	stack: string;
	blurb: string;
};

const rows: Row[] = [
	{
		n: "01",
		layer: "The app",
		figure: "Twins",
		label: "A laptop and a phone running the same app; the part under the pointer lifts with its twin",
		stack: "Next.js · React · TypeScript",
		blurb: "Dashboards for Court Context and Enduro Stats",
	},
	{
		n: "02",
		layer: "The API",
		figure: "Vending",
		label: "A vending machine standing in for an API: requests keep coming in, and each can drops, rolls out and goes down a port; hover a slot to make the request",
		stack: "NestJS · TypeScript · REST",
		blurb: "The frontend asks for exactly the data it needs, and gets just that back",
	},
	{
		n: "03",
		layer: "The pipeline",
		figure: "Rack",
		label: "A server rack: beams from three sources, an antenna, a globe and a stack of sheets, carry data packets into the bottom blade's hidden side, the blades' lights blink as it moves through ingest, transform and load, and packets leave along a beam into a database; hover a blade to slide it out",
		stack: "Lambda · EventBridge · PostgreSQL · DuckDB",
		blurb: "Scheduled ingestion, raw → analytics layers, and a backtesting engine",
	},
];

/** A read-out that settles: figures report every frame, the caption updates at most every 120 ms. */
function useSettledText(initial: string) {
	const [text, setText] = useState(initial);
	const next = useRef(initial);
	const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
	useEffect(() => () => {
		if (timer.current) clearTimeout(timer.current);
	}, []);
	const push = (t: string) => {
		next.current = t || initial;
		if (timer.current) return;
		timer.current = setTimeout(() => {
			timer.current = null;
			setText(next.current);
		}, 120);
	};
	return [text, push] as const;
}

function StackRow({ row }: { row: Row }) {
	const [caption, onRead] = useSettledText("rest");
	return (
		<div className="grid grid-cols-[132px_minmax(0,1fr)] items-center gap-4 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-6">
			<HairlineFigure name={row.figure} label={row.label} intensity={0.7} onRead={onRead} />
			<div className="flex flex-col gap-1 border-l border-dashed border-[#7b8aa3]/45 pl-4 sm:pl-5">
				<span className="font-mono text-xs uppercase tracking-[0.08em] text-blue-400">
					{row.n} · {row.layer}{" "}
					<span className="normal-case tracking-[0.02em] text-[#7b8aa3]" aria-live="off">
						· {caption}
					</span>
				</span>
				<span className="text-[15px] font-semibold leading-6 text-slate-100 sm:text-[17px]">{row.stack}</span>
				<span className="text-[13px] leading-5 text-slate-400 sm:text-sm sm:leading-[21px]">{row.blurb}</span>
			</div>
		</div>
	);
}

export function StackRows() {
	return (
		<div className="flex flex-col gap-[18px]">
			{rows.map((row) => (
				<StackRow key={row.n} row={row} />
			))}
			<p className="m-0 hidden pl-[244px] font-mono text-xs tracking-[0.04em] text-[#7b8aa3] [@media(hover:hover)]:sm:block">
				hover each layer
			</p>
		</div>
	);
}
