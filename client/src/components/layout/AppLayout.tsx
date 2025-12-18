import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  LayoutGrid,
  Users, 
  Settings, 
  LogOut, 
  Plus, 
  Search,
  Bell,
  ChevronRight,
  ChevronLeft
} from "lucide-react";
import logoUrl from "@assets/squadra_logo_1766017681709.png";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/lib/sidebar-context";

export function Sidebar() {
  const [location] = useLocation();
  const { collapsed, setCollapsed } = useSidebar();

  const navItems = [
    { icon: LayoutGrid, label: "Projetos", href: "/projects" },
    { icon: Users, label: "Equipe", href: "/team" },
    { icon: Settings, label: "Configurações", href: "/settings" },
  ];

  return (
    <aside className={cn(
      "bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col h-screen fixed left-0 top-0 z-50 transition-all duration-300",
      collapsed ? "w-20" : "w-64"
    )}>
      <div className={cn("flex items-center gap-3 border-b border-sidebar-border", collapsed ? "px-3 py-4 justify-center" : "p-6 justify-between")}>
        {!collapsed && (
          <>
            <div className="h-8 w-8 rounded bg-primary flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
              <img src={logoUrl} alt="Squadra" className="h-full w-full object-contain p-1" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">squadra</span>
          </>
        )}
        {collapsed && (
          <div className="h-8 w-8 rounded bg-primary flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
            <img src={logoUrl} alt="Squadra" className="h-full w-full object-contain p-1" />
          </div>
        )}
      </div>

      {!collapsed && (
        <div className="px-4 py-3">
          <Button variant="outline" className="w-full justify-start gap-2 bg-sidebar-accent/10 border-sidebar-border hover:bg-sidebar-accent/20 hover:text-white text-sidebar-foreground/80 text-sm">
            <Plus className="h-4 w-4" />
            Novo Projeto
          </Button>
        </div>
      )}

      <nav className="flex-1 px-0">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <a className={cn(
              "flex items-center transition-colors mx-2 my-1 rounded-md",
              collapsed 
                ? "justify-center h-10 w-10" 
                : "gap-3 px-3 py-2 text-sm font-medium",
              location === item.href 
                ? "bg-sidebar-accent text-white" 
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-white"
            )}>
              <item.icon className="h-5 w-5 flex-shrink-0" />
              {!collapsed && item.label}
            </a>
          </Link>
        ))}
      </nav>

      <div className={cn(
        "border-t border-sidebar-border transition-all",
        collapsed ? "px-2 py-3" : "p-4"
      )}>
        <div className={cn(
          "flex items-center rounded-md hover:bg-sidebar-accent/50 cursor-pointer transition-colors",
          collapsed ? "justify-center h-10 w-10" : "gap-3 p-2"
        )}>
          <Avatar className="h-9 w-9 border border-sidebar-border flex-shrink-0">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">João Dev</p>
              <p className="text-xs text-sidebar-foreground/60 truncate">joao@squadra.com</p>
            </div>
          )}
        </div>
        
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            "mt-2 text-sidebar-foreground/50 hover:text-white transition-colors flex items-center justify-center w-full",
            collapsed ? "h-10" : "h-9 p-0"
          )}
          title={collapsed ? "Expandir" : "Recolher"}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>
    </aside>
  );
}

export function Header({ title }: { title?: string }) {
  return (
    <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-display font-bold text-slate-800">{title || "Dashboard"}</h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden md:block w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar..." 
            className="w-full h-9 pl-9 pr-4 rounded-full bg-slate-100 border-none text-sm focus:ring-2 focus:ring-primary/20 outline-none placeholder:text-slate-500"
          />
        </div>
        
        <Button variant="ghost" size="icon" className="relative text-slate-500 hover:text-slate-700 hover:bg-slate-100">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
        </Button>
      </div>
    </header>
  );
}
