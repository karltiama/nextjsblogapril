import Link from "next/link";
import { slug } from "github-slugger";
import { Tag } from "@/components/tag";
import { sortTagsByCount } from "@/components/lib/utils";

interface TagStripProps {
	/** Tag → number of published posts using it */
	tags: Record<string, number>;
	/** Slug of the tag page being viewed; that tag always shows, highlighted */
	currentSlug?: string;
	/** Tags used by fewer posts than this are left to the full /tags page */
	minCount?: number;
}

/**
 * The short row of tags above a post list: only tags shared by a few posts,
 * plus a link to every tag on /tags.
 */
export function TagStrip({ tags, currentSlug, minCount = 2 }: TagStripProps) {
	const shown = sortTagsByCount(tags).filter(
		(tag) => tags[tag] >= minCount || slug(tag) === currentSlug
	);
	const hiddenCount = Object.keys(tags).length - shown.length;

	if (shown.length === 0 && hiddenCount === 0) return null;

	return (
		<nav className="mt-6 border-t border-border/50 pt-5" aria-label="Browse posts by tag">
			<div className="flex flex-wrap items-center gap-2">
				{shown.map((tag) => (
					<Tag
						tag={tag}
						key={tag}
						count={tags[tag]}
						current={slug(tag) === currentSlug}
						subtle
					/>
				))}
				{hiddenCount > 0 && (
					<Link
						href="/tags"
						className="inline-flex min-h-8 items-center px-1.5 text-xs font-semibold text-blue-300 hover:text-blue-100">
						All tags →
					</Link>
				)}
			</div>
		</nav>
	);
}
