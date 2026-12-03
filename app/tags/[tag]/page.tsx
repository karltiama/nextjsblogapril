import { posts } from "#site/content";
import { PostItem } from "@/components/post-item";
import { TagStrip } from "@/components/tag-strip";
import { getAllTags, getPostsByTagSlug, getPublishedPosts, sortPosts } from "@/components/lib/utils";
import { slug } from "github-slugger";
import { Metadata } from "next";
import { notFound } from "next/navigation";

const publishedPosts = getPublishedPosts(posts);

interface TagPageProps {
	params: Promise<{
		tag: string;
	}>;
}

export async function generateMetadata({
	params,
}: TagPageProps): Promise<Metadata> {
	const { tag } = await params;
	return {
		title: tag,
		description: `Posts on the topic of ${tag}`,
	};
}

export const generateStaticParams = () => {
	const tags = getAllTags(publishedPosts);
	const paths = Object.keys(tags).map((tag) => ({ tag: slug(tag) }));
	return paths;
};

export default async function TagPage({ params }: TagPageProps) {
	const { tag } = await params;
	const title = tag.split("-").join(" ");

	const displayPosts = sortPosts(getPostsByTagSlug(publishedPosts, tag));
	// Tags used only by drafts have no page
	if (displayPosts.length === 0) notFound();
	const tags = getAllTags(publishedPosts);

	return (
		<div className="container max-w-4xl py-6 lg:py-10">
			<div className="flex flex-col items-start gap-4 md:flex-row md:justify-between md:gap-8">
				<div className="flex-1 space-y-4">
					<h1 className="inline-block font-black text-4xl lg:text-5xl capitalize">
						{title}
					</h1>
				</div>
			</div>
			<TagStrip tags={tags} currentSlug={tag} />
			<div className="mt-8">
				<hr />
				{displayPosts?.length > 0 ? (
					<ul className="flex flex-col">
						{displayPosts.map((post) => {
							const { slug, date, title, description, tags } = post;
							return (
								<li key={slug}>
									<PostItem
										slug={slug}
										date={date}
										title={title}
										description={description}
										tags={tags}
									/>
								</li>
							);
						})}
					</ul>
				) : (
					<p>Nothing to see here yet</p>
				)}
			</div>
		</div>
	);
}
