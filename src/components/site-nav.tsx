"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { CollectionIcon } from "@/components/collection-icon";
import type { PostCollectionSummary } from "@/lib/types";
import { cn, formatCompactDate } from "@/lib/utils";

export interface NavMenu {
  key: string;
  label: string;
  href: string;
  kindLabel: string;
  viewAllLabel: string;
  collections: PostCollectionSummary[];
}

export interface NavItem {
  href: string;
  label: string;
  menu?: NavMenu;
}

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function MegaMenu({ menu }: { menu: NavMenu }) {
  const [activeId, setActiveId] = useState<string | undefined>(
    menu.collections[0]?.id,
  );

  const active =
    menu.collections.find((item) => item.id === activeId) ??
    menu.collections[0];

  if (!active) {
    return (
      <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2">
        <div className="w-72 rounded-xl border border-border-subtle bg-background/95 p-5 text-sm text-muted shadow-xl backdrop-blur">
          还没有{menu.kindLabel}。
        </div>
      </div>
    );
  }

  return (
    <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2">
      <div className="w-[600px] overflow-hidden rounded-xl border border-border-subtle bg-background/95 shadow-xl backdrop-blur">
        <div className="flex">
          <div className="w-56 shrink-0 border-r border-border-subtle p-3">
            <p className="px-2 pb-2 font-mono text-[11px] uppercase tracking-wider text-muted">
              {menu.kindLabel}
            </p>
            <ul className="space-y-0.5">
              {menu.collections.map((collection) => {
                const selected = collection.id === active.id;
                return (
                  <li key={collection.id}>
                    <button
                      type="button"
                      onFocus={() => setActiveId(collection.id)}
                      onMouseEnter={() => setActiveId(collection.id)}
                      className={cn(
                        "flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-left text-sm transition-colors",
                        selected
                          ? "bg-surface text-foreground"
                          : "text-muted hover:bg-surface hover:text-foreground",
                      )}
                    >
                      <span
                        className={cn(
                          "h-4 w-0.5 rounded-full transition-colors",
                          selected ? "bg-accent" : "bg-transparent",
                        )}
                      />
                      <CollectionIcon
                        icon={collection.icon}
                        name={collection.name}
                        className="h-5 w-5"
                      />
                      <span className="min-w-0 flex-1 truncate">
                        {collection.name}
                      </span>
                      <span className="font-mono text-[11px] text-muted">
                        {collection.postCount}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="min-w-0 flex-1 p-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
              {active.name} · 最近
            </p>

            <ul className="mt-2 space-y-1">
              {active.recentPosts.length === 0 ? (
                <li className="py-6 text-center text-sm text-muted">
                  暂无内容
                </li>
              ) : (
                active.recentPosts.map((post) => (
                  <li key={post.id}>
                    <Link
                      href={`/posts/${post.id}`}
                      className="flex items-baseline gap-2.5 rounded-md px-2 py-1.5 transition-colors hover:bg-surface"
                    >
                      <span className="shrink-0 font-mono text-[11px] text-muted">
                        {formatCompactDate(post.occurredAt)}
                      </span>
                      <span className="min-w-0 truncate text-sm text-foreground">
                        {post.title || post.summary}
                      </span>
                    </Link>
                  </li>
                ))
              )}
            </ul>

            <div className="mt-3 flex items-center justify-between border-t border-border-subtle pt-3">
              <Link
                href={`/collections/${active.id}`}
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                {menu.viewAllLabel} →
              </Link>
              <span className="font-mono text-[11px] text-muted">
                共 {menu.collections.reduce((sum, item) => sum + item.postCount, 0)} 篇
                {menu.kindLabel === "分类" ? "文稿" : "手记"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SiteNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [openKey, setOpenKey] = useState<string | null>(null);

  return (
    <nav className="hidden items-center gap-1 sm:flex">
      {items.map((item) => {
        const active = isActive(pathname, item.href);

        if (!item.menu) {
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-2.5 py-1.5 text-sm transition-colors hover:bg-surface hover:text-foreground",
                active ? "text-foreground" : "text-muted",
              )}
            >
              {item.label}
            </Link>
          );
        }

        return (
          <div
            key={item.href}
            className="relative"
            onClick={() => setOpenKey(null)}
            onMouseEnter={() => setOpenKey(item.menu!.key)}
            onMouseLeave={() => setOpenKey(null)}
          >
            <Link
              href={item.href}
              className={cn(
                "flex items-center rounded-md px-2.5 py-1.5 text-sm transition-colors hover:bg-surface hover:text-foreground",
                active || openKey === item.menu.key
                  ? "text-foreground"
                  : "text-muted",
              )}
            >
              {item.label}
            </Link>

            {openKey === item.menu.key ? <MegaMenu menu={item.menu} /> : null}
          </div>
        );
      })}
    </nav>
  );
}
