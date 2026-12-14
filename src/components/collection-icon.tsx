import { cn } from "@/lib/utils";

interface CollectionIconProps {
  icon?: string | null;
  name?: string;
  className?: string;
}

export function CollectionIcon({ icon, name, className }: CollectionIconProps) {
  const base = cn(
    "flex shrink-0 items-center justify-center overflow-hidden rounded-md",
    className,
  );

  if (icon && (icon.startsWith("http") || icon.startsWith("/"))) {
    return (
      <span className={base}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={icon}
          alt={name ?? ""}
          className="h-full w-full object-cover"
        />
      </span>
    );
  }

  if (icon) {
    return <span className={cn(base, "text-lg")}>{icon}</span>;
  }

  return (
    <span className={cn(base, "font-mono text-sm text-muted")}>
      {(name ?? "?").charAt(0).toUpperCase()}
    </span>
  );
}
