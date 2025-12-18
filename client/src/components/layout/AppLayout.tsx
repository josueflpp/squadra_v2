import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  Layout, 
  KanbanSquare, 
  Users, 
  Settings, 
  LogOut, 
  Plus, 
  Search,
  Bell
} from "lucide-react";
import logoUrl from "@assets/squadra_logo_1766017681709.png";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function Sidebar() {
  const [location] = useLocation();

  const navItems = [
    { icon: Layout, label: "Dashboard", href: "/" },
    { icon: KanbanSquare, label: "Meus Boards", href: "/boards" },
    { icon: Users, label: "Equipe", href: "/team" },
    { icon: Settings, label: "Configurações", href: "/settings" },
  ];

  return (
    <aside className="w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col h-screen fixed left-0 top-0 z-50">
      <div className="p-6 flex items-center gap-3">
        <div className="h-8 w-8 rounded bg-primary flex items-center justify-center text-white font-bold text-lg">
          <img src={logoUrl} alt="Squadra" className="h-full w-full object-contain p-1" />
        </div>
        <span className="font-display font-bold text-xl tracking-tight">squadra</span>
      </div>

      <div className="px-4 mb-6">
        <Button variant="outline" className="w-full justify-start gap-2 bg-sidebar-accent/10 border-sidebar-border hover:bg-sidebar-accent/20 hover:text-white text-sidebar-foreground/80">
          <Plus className="h-4 w-4" />
          Novo Projeto
        </Button>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <a className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
              location === item.href 
                ? "bg-sidebar-accent text-white" 
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-white"
            )}>
              <item.icon className="h-5 w-5" />
              {item.label}
            </a>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 p-2 rounded-md hover:bg-sidebar-accent/50 cursor-pointer transition-colors">
          <Avatar className="h-9 w-9 border border-sidebar-border">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">João Developer</p>
            <p className="text-xs text-sidebar-foreground/60 truncate">joao@squadra.com</p>
          </div>
          <LogOut className="h-4 w-4 text-sidebar-foreground/50 hover:text-white" />
        </div>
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
