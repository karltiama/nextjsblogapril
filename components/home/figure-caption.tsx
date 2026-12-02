"use client";

import { useEffect, useRef, useState } from "react";
import { HairlineFigure, type FigureName } from "@/components/hairline/hairline-figure";

type Props = {
	name: FigureName;
	label: string;
	hint: string;
	intensity?: number;
	play?: boolean;
	plate?: string;
	className?: string;
};

/** A figure with its live read-out underneath: "<read-out> · <hint>". */
export function FigureWithCaption({ name, label, hint, intensity = 0.6, play = false, plate, className }: Props) {
	const [caption, setCaption] = useState("rest");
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
			setCaption(next.current);
		}, 120);
	};
	return (
		<div className={className}>
			<HairlineFigure name={name} label={label} intensity={intensity} play={play} plate={plate} onRead={onRead} />
			<p className="m-0 mt-2 flex items-center justify-center gap-3 font-mono text-xs tracking-[0.04em] text-[#7b8aa3]">
				<span className="text-blue-300">{caption}</span>
				<span aria-hidden="true">·</span>
				<span>{hint}</span>
			</p>
		</div>
	);
}
