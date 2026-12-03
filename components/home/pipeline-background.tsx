/**
 * Decorative background for the hero: a faint isometric data pipeline (three
 * sources -> ingest -> transform -> store / serve), drawn on the same axes and
 * in the same colours as the Hairline figures. Static, hidden from assistive
 * tech, and clipped so it never sits behind the headline.
 */

// Geometry generated once on the figures' isometric axes (30 degrees).
const PIPES = [
	"M655.2 120.0 L430.0 250.0",
	"M430.0 -20.0 L430.0 250.0",
	"M559.9 -20.0 L559.9 175.0",
	"M430.0 250.0 L430.0 410.0",
	"M430.0 410.0 L-20.3 670.0",
	"M430.0 410.0 L559.9 485.0",
];

const NODE = { fill: "#0a0a0f", stroke: "#4a5568", strokeWidth: 1.1 } as const;

export function PipelineBackground() {
	return (
		<div
			aria-hidden="true"
			data-testid="pipeline-background"
			// Starts where the text column ends (560px + 40px padding) and fades in,
			// so the lines never run behind the headline at any width.
			className="pointer-events-none absolute inset-y-0 left-[600px] right-0 z-0 hidden overflow-hidden md:block [mask-image:linear-gradient(to_right,transparent,black_60px)]">
			<svg
				width="640"
				height="720"
				viewBox="0 0 640 720"
				focusable="false"
				// Below 1024px only ~200-400px of space is free, so the whole cluster is
				// drawn at 70% to keep the nodes in view instead of cropping them.
				className="absolute right-0 top-0 origin-top-right scale-[0.7] opacity-60 lg:scale-100">
				<defs>
					<linearGradient id="hero-pipes-fade-x" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="640" y2="0">
						<stop offset="0.3" stopColor="#fff" stopOpacity="0" />
						<stop offset="0.6" stopColor="#fff" stopOpacity="1" />
					</linearGradient>
					<linearGradient id="hero-pipes-fade-y" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="720">
						<stop offset="0.7" stopColor="#fff" stopOpacity="1" />
						<stop offset="1" stopColor="#fff" stopOpacity="0" />
					</linearGradient>
					<mask id="hero-pipes-mask-x" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="720">
						<rect width="640" height="720" fill="url(#hero-pipes-fade-x)" />
					</mask>
					<mask id="hero-pipes-mask-y" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="720">
						<rect width="640" height="720" fill="url(#hero-pipes-fade-y)" />
					</mask>
				</defs>
				<g mask="url(#hero-pipes-mask-y)">
					<g mask="url(#hero-pipes-mask-x)">
						{/* a faint rail under each dotted route so it reads as a pipe */}
						{PIPES.map((d) => (
							<path key={`rail-${d}`} d={d} fill="none" stroke="#1e293b" strokeWidth={1} />
						))}
						{PIPES.map((d) => (
							<path
								key={`dots-${d}`}
								d={d}
								fill="none"
								stroke="#64748b"
								strokeWidth={2.2}
								strokeLinecap="round"
								strokeDasharray="0 8"
							/>
						))}
						{/* ingest */}
						<path d="M430.0 235.0 L443.0 242.5 L443.0 257.5 L430.0 265.0 L417.0 257.5 L417.0 242.5 Z" {...NODE} strokeLinejoin="round" />
						<path d="M430.0 250.0 L430.0 265.0 M430.0 250.0 L417.0 242.5 M430.0 250.0 L443.0 242.5" fill="none" stroke={NODE.stroke} strokeWidth={NODE.strokeWidth} />
						{/* transform */}
						<path d="M430.0 395.0 L443.0 402.5 L443.0 417.5 L430.0 425.0 L417.0 417.5 L417.0 402.5 Z" {...NODE} strokeLinejoin="round" />
						<path d="M430.0 410.0 L430.0 425.0 M430.0 410.0 L417.0 402.5 M430.0 410.0 L443.0 402.5" fill="none" stroke={NODE.stroke} strokeWidth={NODE.strokeWidth} />
						<circle cx="430.0" cy="402.5" r="2.2" fill="#60a5fa" fillOpacity="0.7" />
						{/* where two sources join */}
						<circle cx="559.9" cy="175.0" r="2.6" {...NODE} />
						{/* store */}
						<path d="M542.9 472.0 L542.9 498.0 A17.0 9.8 0 0 0 576.9 498.0 L576.9 472.0" {...NODE} />
						<ellipse cx="559.9" cy="472.0" rx="17.0" ry="9.8" {...NODE} />
						<path d="M542.9 480.7 A17.0 9.8 0 0 0 576.9 480.7" fill="none" stroke="#334155" strokeWidth={1} />
					</g>
				</g>
			</svg>
		</div>
	);
}
