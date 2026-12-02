"use client";

import { useEffect, useRef, type CSSProperties } from "react";

export type FigureName = "Twins" | "Vending" | "Rack" | "Court" | "Draft";

type Handle = {
	update: (next: { intensity?: number; play?: boolean; onRead?: (text: string) => void }) => void;
	destroy: () => void;
};

type HairlineFigureProps = {
	name: FigureName;
	/** What the figure shows, for screen readers. */
	label: string;
	/** 0–1: each figure maps it to its own range (height, speed…). */
	intensity?: number;
	/** Run the figure's guided tour on its own, as if someone were hovering it. */
	play?: boolean;
	/** The figure's read-out: "rest" at rest, otherwise what the pointer is on. */
	onRead?: (text: string) => void;
	/** Fill colour of the figure's faces; match the surface it sits on. */
	plate?: string;
	className?: string;
};

/**
 * Mounts one Hairline figure. The figure code is loaded on the client only, after hydration,
 * so it never blocks the first paint, and it pauses itself when scrolled out of view.
 */
export function HairlineFigure({
	name,
	label,
	intensity = 0.5,
	play = false,
	onRead,
	plate = "#0a0a0f",
	className,
}: HairlineFigureProps) {
	const ref = useRef<HTMLDivElement>(null);
	const handle = useRef<Handle | null>(null);
	const read = useRef(onRead);
	read.current = onRead;

	useEffect(() => {
		let cancelled = false;
		import("./figures").then(({ mountFigure }) => {
			if (cancelled || !ref.current) return;
			handle.current = mountFigure(name, ref.current, {
				intensity,
				play,
				theme: "dark",
				label,
				onRead: (text: string) => read.current?.(text),
			}) as Handle;
		});
		return () => {
			cancelled = true;
			handle.current?.destroy();
			handle.current = null;
		};
		// Mount once per figure; intensity and play are applied below without remounting.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [name]);

	useEffect(() => {
		handle.current?.update({ intensity, play });
	}, [intensity, play]);

	const vars = {
		"--hairline-plate": plate,
		"--hairline-hi": "#93c5fd",
		"--hairline-edge": "#7b8aa3",
		"--hairline-mid": "#4a5568",
		"--hairline-lo": "#334155",
		"--hairline-stroke": "1.2",
	} as CSSProperties;

	return (
		<div
			ref={ref}
			role="img"
			aria-label={label}
			className={className}
			style={{ display: "block", position: "relative", aspectRatio: "5 / 4", width: "100%", ...vars }}
		/>
	);
}
