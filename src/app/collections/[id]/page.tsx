import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CollectionIcon } from "@/components/collection-icon";
import { apiGetOrNull } from "@/lib/api";
import type { PostCollectionDetail } from "@/lib/types";
import {
  POST_COLLECTION_KIND_LABEL,
  type PostCollectionKind,
} from "@/lib/types";
import {
  formatMonthDay,
  formatRelative,
  groupByYear,
} from "@/lib/utils";

interface CollectionPageProps {
  params: Promise<{ id: string }>;
}

async function loadCollection(id: string) {
  return await apiGetOrNull<PostCollectionDetail>(
    `/api/post-collections/public/${id}`,
    30,
    ["posts"],
  );
}

export async function generateMetadata({
  params,
}: CollectionPageProps): Promise<Metadata> {
  const { id } = await params;
  const collection = await loadCollection(id);

  if (!collection) {
    return { title: "集合不存在" };
  }

  return {
    title: collection.name,
    description: collection.description ?? undefined,
  };
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { id } = await params;
  const collection = await loadCollection(id);

  if (!collection) {
    notFound();
  }

  const groups = groupByYear(collection.items);
  const backHref = collection.kind === 1 ? "/notes" : "/manuscripts";
  const backLabel = collection.kind === 1 ? "返回手记" : "返回文稿";
  const kindLabel =
    POST_COLLECTION_KIND_LABEL[collection.kind as PostCollectionKind];

  return (
    <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
      <div className="border-b border-border-subtle pb-8 pt-12 sm:pt-16">
        <Link
          href={backHref}
          className="font-mono text-[11px] text-muted transition-colors hover:text-foreground"
        >
          ← {backLabel}
        </Link>

        <div className="mt-6 flex items-start gap-4">
          <CollectionIcon
            icon={collection.icon}
            name={collection.name}
            className="h-12 w-12 rounded-xl bg-surface text-xl"
          />
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold leading-snug tracking-tight sm:text-[28px]">
              {collection.name}
            </h1>
            {collection.description ? (
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                {collection.description}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted">
          <span className="rounded border border-border-subtle px-1.5 py-0.5">
            {kindLabel}
          </span>
          <span>收录 {collection.totalCount}</span>
          <span>·</span>
          <span>
            {collection.lastUpdatedAt
              ? `最近更新 ${formatRelative(collection.lastUpdatedAt)}`
              : "还没有内容"}
          </span>
        </div>
      </div>

      {groups.length === 0 ? (
        <div className="py-20 text-center text-sm text-muted">
          这个{kindLabel}还没有公开的内容。
        </div>
      ) : (
        <div className="py-6">
          {groups.map((group) => (
            <section key={group.key} className="flex gap-4 py-5 sm:gap-6">
              <div className="w-12 shrink-0 pt-0.5 text-right font-mono text-xs text-muted sm:w-14">
                {group.label}
              </div>

              <div className="relative flex-1 border-l border-border-subtle pl-5">
                {group.items.map((post) => (
                  <div key={post.id} className="relative pb-6 last:pb-0">
                    <span className="absolute top-1.5 -left-[25px] h-2 w-2 rounded-full bg-border-strong ring-4 ring-background" />
                    <Link href={`/posts/${post.id}`} className="group block">
                      <div className="font-mono text-[11px] text-muted">
                        {formatMonthDay(post.occurredAt)}
                      </div>
                      <div className="mt-1 text-[15px] font-medium leading-snug tracking-tight text-foreground transition-colors group-hover:text-accent">
                        {post.title || post.summary}
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
