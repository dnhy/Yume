import { AlertCircle } from "lucide-react";

import { ProjectCard } from "@/components/project-card";
import { apiGetFresh } from "@/lib/api";
import type { ProjectItem } from "@/lib/types";

export const metadata = {
  title: "项目集",
  description: "做过的个人项目，点击查看 GitHub 地址。",
};

export default async function ProjectsPage() {
  const result = await apiGetFresh<ProjectItem[]>("/api/projects/public")
    .then((data) => ({ data, error: null as string | null }))
    .catch((exception) => ({
      data: null,
      error: exception instanceof Error ? exception.message : "加载失败",
    }));

  const items = result.data;
  const error = result.error;

  return (
    <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
      <section className="border-b border-border-subtle pb-10 pt-14 sm:pt-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          Projects
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          项目集
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
          做过的个人项目，每个卡片都能跳转到对应的 GitHub 地址。
        </p>

        {items ? (
          <p className="mt-6 font-mono text-[11px] text-muted">
            共 {items.length} 个项目
          </p>
        ) : null}
      </section>

      {error ? (
        <div className="mt-8 flex items-start gap-3 rounded-lg border border-border-subtle bg-surface px-4 py-3">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
          <div className="text-sm text-muted">
            <p className="text-foreground">暂时无法加载项目</p>
            <p className="mt-1 font-mono text-[11px]">{error}</p>
          </div>
        </div>
      ) : null}

      {!error && items?.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-sm text-muted">还没有添加项目。</p>
          <p className="mt-2 font-mono text-[11px] text-muted">
            在后台添加项目后，这里会显示项目卡片。
          </p>
        </div>
      ) : null}

      {items && items.length > 0 ? (
        <div className="grid gap-4 py-8 sm:grid-cols-2">
          {items.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
