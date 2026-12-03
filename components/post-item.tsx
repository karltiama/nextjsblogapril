import { Calendar } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "./ui/button";
import { cn, formatDate } from "@/components/lib/utils";
import { Tag } from "./tag";

const MAX_CARD_TAGS = 3;

interface PostItemProps {
	slug: string;
	title: string;
	description?: string;
	date: string;
	tags?: Array<string>;
}

export function PostItem({
	slug,
	title,
	description,
	date,
	tags,
}: PostItemProps) {
	// Velite slugs have no leading slash ("blog/my-post"). Both links must be
	// absolute, or they resolve against the current page (e.g. /tags/aws).
	const href = "/" + slug.replace(/^\/+/, "");

	return (
		<article className="flex flex-col gap-3 border-border border-b py-4 px-2 sm:px-4">
			<div>
				<h2 className="text-lg sm:text-xl md:text-2xl font-bold leading-tight">
					<Link 
						href={href}
						className="break-words hyphens-auto hover:text-blue-400 transition-colors"
					>
						{title}
					</Link>
				</h2>
			</div>
			{tags && tags.length > 0 && (
				<div className="flex flex-wrap gap-2">
					{/* Cards show the first three; the post page lists them all */}
					{tags.slice(0, MAX_CARD_TAGS).map((tag) => (
						<Tag tag={tag} key={tag} />
					))}
				</div>
			)}
			{description && (
				<div className="text-muted-foreground text-sm sm:text-base leading-relaxed">
					{description}
				</div>
			)}
			<div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-2">
				<dl>
					<dt className="sr-only">Published on</dt>
					<dd className="text-sm sm:text-base font-medium flex items-center gap-1 text-muted-foreground">
						<Calendar className="h-4 w-4" />
						<time dateTime={date}>{formatDate(date)}</time>
					</dd>
				</dl>
				<Link
					href={href}
					className={cn(
						buttonVariants({ variant: "link" }),
						"py-0 h-auto self-start sm:self-auto text-blue-400 hover:text-blue-300 font-semibold"
					)}
				>
					Read More →
				</Link>
			</div>
		</article>
	);
}
