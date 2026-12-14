import Image from "next/image";
import Link from "next/link";

import { auth, githubEnabled, signIn, signOut } from "@/auth";
import { SiteNav, type NavItem } from "@/components/site-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { apiGet } from "@/lib/api";
import type { PostCollectionSummary } from "@/lib/types";

async function signInWithGithub() {
  "use server";
  await signIn("github", { redirectTo: "/" });
}

async function signOutAction() {
  "use server";
  await signOut({ redirectTo: "/" });
}

export async function SiteHeader() {
  const session = await auth();

  const [columns, categories] = await Promise.all([
    apiGet<PostCollectionSummary[]>(
      "/api/post-collections/public?Kind=1&RecentCount=5",
      60,
      ["posts"],
    ).catch(() => [] as PostCollectionSummary[]),
    apiGet<PostCollectionSummary[]>(
      "/api/post-collections/public?Kind=2&RecentCount=5",
      60,
      ["posts"],
    ).catch(() => [] as PostCollectionSummary[]),
  ]);

  const navItems: NavItem[] = [
    { href: "/", label: "首页" },
    {
      href: "/manuscripts",
      label: "文稿",
      menu: {
        key: "manuscripts",
        label: "文稿",
        href: "/manuscripts",
        kindLabel: "分类",
        viewAllLabel: "查看全部文稿",
        collections: categories,
      },
    },
    {
      href: "/notes",
      label: "手记",
      menu: {
        key: "notes",
        label: "手记",
        href: "/notes",
        kindLabel: "专栏",
        viewAllLabel: "查看全部手记",
        collections: columns,
      },
    },
    { href: "/deadlines", label: "Deadline" },
    { href: "/projects", label: "项目" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="font-mono text-sm font-medium tracking-tight text-foreground"
          >
            dnhy<span className="text-muted">.space</span>
          </Link>

          <nav className="hidden items-center gap-1 sm:flex">
            <SiteNav items={navItems} />
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          {!githubEnabled ? null : session?.user ? (
            <div className="flex items-center gap-2">
              {session.user.avatarUrl ? (
                <Image
                  src={session.user.avatarUrl}
                  alt={session.user.name ?? "avatar"}
                  width={24}
                  height={24}
                  className="rounded-full border border-border-subtle"
                />
              ) : null}
              <span className="hidden font-mono text-xs text-muted sm:inline">
                {session.user.login ?? session.user.name}
              </span>
              <form action={signOutAction}>
                <button
                  type="submit"
                  className="rounded-md border border-border-subtle px-2.5 py-1 text-xs text-muted transition-colors hover:border-border-strong hover:text-foreground"
                >
                  退出
                </button>
              </form>
            </div>
          ) : (
            <form action={signInWithGithub}>
              <button
                type="submit"
                className="rounded-md bg-foreground px-3 py-1.5 text-xs font-medium text-background transition-opacity hover:opacity-85"
              >
                使用 GitHub 登录
              </button>
            </form>
          )}
        </div>
      </div>
    </header>
  );
}
