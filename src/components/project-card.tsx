import { ArrowUpRight } from "lucide-react";

import type { ProjectItem } from "@/lib/types";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const initial = project.name.trim().charAt(0).toUpperCase() || "?";

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface/40 transition-colors hover:border-border-strong hover:bg-surface"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border-subtle bg-background">
        {project.avatarUrl ? (
          // 预览图来自后台填写的任意地址，使用原生 img 避免限制可用域名。
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.avatarUrl}
            alt={`${project.name} 预览图`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-surface">
            <span className="font-mono text-4xl font-medium text-muted-strong">
              {initial}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 px-4 py-3.5">
        <h2 className="truncate text-sm font-medium tracking-tight text-foreground">
          {project.name}
        </h2>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-foreground" />
      </div>
    </a>
  );
}
