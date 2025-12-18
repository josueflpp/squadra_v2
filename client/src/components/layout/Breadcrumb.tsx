import { Link, useLocation } from "wouter";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumb() {
  const [location] = useLocation();

  let breadcrumbs: BreadcrumbItem[] = [];

  if (location === "/projects") {
    breadcrumbs = [{ label: "Projetos" }];
  } else if (location === "/team") {
    breadcrumbs = [{ label: "Equipe" }];
  } else if (location === "/settings") {
    breadcrumbs = [{ label: "Configurações" }];
  } else if (location.startsWith("/board/")) {
    const boardId = location.split("/").pop();
    breadcrumbs = [
      { label: "Projetos", href: "/projects" },
      { label: "Quadro", href: `/board/${boardId}` },
    ];
  }

  if (breadcrumbs.length === 0) {
    return null;
  }

  return (
    <nav className="flex items-center gap-2 text-sm" data-testid="breadcrumb">
      {breadcrumbs.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          {index > 0 && <ChevronRight className="h-4 w-4 text-slate-400" />}
          {item.href ? (
            <Link href={item.href}>
              <a className="text-primary hover:text-primary/80 transition-colors font-medium">
                {item.label}
              </a>
            </Link>
          ) : (
            <span className="text-slate-600 font-medium">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
}
