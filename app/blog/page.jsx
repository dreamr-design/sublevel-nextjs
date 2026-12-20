import PostList from '@/components/post-list';
import { listPages } from '@/lib/posts';

export const metadata = {
  title: "Blog · Sublevel Audio",
  description: "Notes from the booth: how our producers build sample packs, prep DJ sets, mix in key and clear samples for release, written by the people who make the sounds.",
};

export default function Blog() {
  return <PostList {...listPages()[0]} />;
}
