import { AlertCircle } from "lucide-react";

import { CollectionGrid } from "@/components/collection-grid";
import { PostTimeline } from "@/components/post-timeline";
import { apiGetFresh } from "@/lib/api";
import type {
  PagedResult,
  PostCollectionSummary,
  PostListItem,
} from "@/lib/types";

export const metadata = {
  title: "手记",
  description: "按专栏整理的手记，记录走过的路和想清楚的事。",
};

export default async function NotesPage() {
  const [collections, posts] = await Promise.all([
    apiGetFresh<PostCollectionSummary[]>(
      "/api/post-collections/public?Kind=1&RecentCount=1",
    )
      .then((data) => ({ data, error: null as string | null }))
      .catch((exception) => ({
        data: [] as PostCollectionSummary[],
        error: exception instanceof Error ? exception.message : "加载失败",
      })),
    apiGetFresh<PagedResult<PostListItem>>(
      "/api/posts/public?Type=2&SkipCount=0&MaxResultCount=100",
    )
      .then((data) => ({ data, error: null as string | null }))
      .catch((exception) => ({
        data: null,
        error: exception instanceof Error ? exception.message : "加载失败",
      })),
  ]);

  const error = collections.error ?? posts.error;

  return (
    <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
      <section className="border-b border-border-subtle pb-10 pt-14 sm:pt-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          Notes
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          手记
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
          按专栏沉淀下来的长内容。选一个专栏，顺着时间往回读。
        </p>
      </section>

      {error ? (
        <div className="mt-8 flex items-start gap-3 rounded-lg border border-border-subtle bg-surface px-4 py-3">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
          <div className="text-sm text-muted">
            <p className="text-foreground">暂时无法加载手记</p>
            <p className="mt-1 font-mono text-[11px]">{error}</p>
          </div>
        </div>
      ) : (
        <>
          <CollectionGrid collections={collections.data} />

          {posts.data && posts.data.items.length > 0 ? (
            <>
              <div className="mt-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-muted">
                <span>全部手记</span>
                <span className="h-px flex-1 bg-border-subtle" />
                <span>{posts.data.totalCount}</span>
              </div>
              <PostTimeline posts={posts.data.items} />
            </>
          ) : (
            <div className="py-20 text-center text-sm text-muted">
              还没有公开的手记。
            </div>
          )}
        </>
      )}
    </div>
  );
}
