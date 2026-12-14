import { PostCard } from "@/components/post-card";
import type { PostListItem } from "@/lib/types";
import { groupByMonth } from "@/lib/utils";

export function PostTimeline({ posts }: { posts: PostListItem[] }) {
  const groups = groupByMonth(posts);

  if (groups.length === 0) {
    return null;
  }

  return (
    <>
      {groups.map((group) => (
        <section key={group.key} className="mt-6">
          <h2 className="sticky top-14 z-10 -mx-1 flex items-center gap-3 bg-background/90 px-1 py-3 font-mono text-[11px] uppercase tracking-wider text-muted backdrop-blur">
            <span>{group.label}</span>
            <span className="h-px flex-1 bg-border-subtle" />
            <span>{group.items.length}</span>
          </h2>

          <div>
            {group.items.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
