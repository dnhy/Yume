import Link from "next/link";

import { CollectionIcon } from "@/components/collection-icon";
import type { PostCollectionSummary } from "@/lib/types";
import { formatRelative } from "@/lib/utils";

export function CollectionGrid({
  collections,
}: {
  collections: PostCollectionSummary[];
}) {
  if (collections.length === 0) {
    return null;
  }

  return (
    <div className="grid gap-3 py-8 sm:grid-cols-2">
      {collections.map((collection) => (
        <Link
          key={collection.id}
          href={`/collections/${collection.id}`}
          className="group flex gap-3.5 rounded-xl border border-border-subtle p-4 transition-colors hover:border-border-strong hover:bg-surface"
        >
          <CollectionIcon
            icon={collection.icon}
            name={collection.name}
            className="h-10 w-10 rounded-lg bg-surface"
          />

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <h3 className="truncate text-sm font-medium text-foreground">
                {collection.name}
              </h3>
              <span className="shrink-0 font-mono text-[11px] text-muted">
                {collection.postCount}
              </span>
            </div>

            {collection.description ? (
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                {collection.description}
              </p>
            ) : null}

            <p className="mt-2 font-mono text-[11px] text-muted">
              {collection.lastUpdatedAt
                ? `最近更新 ${formatRelative(collection.lastUpdatedAt)}`
                : "还没有内容"}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
