import PostList from '@/components/post-list';
import { listPages } from '@/lib/posts';

export const dynamicParams = false;

export const metadata = {
  title: "Blog · Sublevel Audio",
  description: "Notes from the booth: how our producers build sample packs, prep DJ sets, mix in key and clear samples for release, written by the people who make the sounds.",
};

// A static export refuses a dynamic route with no pages, so a blog of one list page writes it here as page 1
export function generateStaticParams() {
  const pages = listPages();
  return (pages.length > 1 ? pages.slice(1) : pages).map((page) => ({ number: String(page.number) }));
}

export default async function BlogPage({ params }) {
  const { number } = await params;
  return <PostList {...listPages()[Number(number) - 1]} />;
}
