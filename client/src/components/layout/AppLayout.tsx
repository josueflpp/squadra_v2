import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { 
  LayoutGrid,
  Users, 
  Settings, 
  LogOut, 
  Search,
  Bell,
  Menu,
  User
} from "lucide-react";
import logoUrl from "@assets/squadra_logo_1766017681709.png";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/lib/sidebar-context";
import { Breadcrumb } from "./Breadcrumb";

export function Sidebar() {
  const [location] = useLocation();
  const { collapsed } = useSidebar();

  const navItems = [
    { icon: LayoutGrid, label: "Projetos", href: "/projects" },
    { icon: Users, label: "Equipe", href: "/team" },
    { icon: Settings, label: "Configurações", href: "/settings" },
  ];

  return (
    <aside className={cn(
      "bg-gradient-to-b from-[#1F3A5F] to-[#0F2438] text-sidebar-foreground border-r border-sidebar-border flex flex-col h-screen fixed left-0 top-0 z-50 transition-all duration-300",
      collapsed ? "w-20" : "w-64"
    )}>
      {/* Header with Logo */}
      <div className={cn(
        "border-b border-white/10 bg-gradient-to-r from-[#2A4A7C] to-[#1F3A5F] backdrop-blur-sm",
        collapsed ? "px-3 py-5 flex justify-center" : "px-6 py-6"
      )}>
        {collapsed ? (
          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#2EC4B6] to-[#1F8A70] flex items-center justify-center text-white font-bold text-lg flex-shrink-0 shadow-lg ring-2 ring-white/10">
            <img src={logoUrl} alt="Squadra" className="h-full w-full object-contain p-2" />
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-[#2EC4B6] to-[#1F8A70] flex items-center justify-center text-white font-bold text-xl flex-shrink-0 shadow-lg ring-2 ring-white/10">
              <img src={logoUrl} alt="Squadra" className="h-full w-full object-contain p-2" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-white text-lg tracking-tight leading-tight">squadra</span>
              <span className="text-[9px] font-semibold text-white/60 tracking-widest uppercase">Gestão</span>
            </div>
          </div>
        )}
      </div>

      {/* Navigation - Top Aligned */}
      <nav className="px-0 flex flex-col justify-start pt-4 gap-1">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <a className={cn(
              "flex items-center transition-all rounded-lg mx-2 px-4 py-2.5 text-sm font-medium",
              collapsed 
                ? "justify-center h-10 w-10 mx-auto" 
                : "gap-3",
              location === item.href 
                ? "bg-white/20 text-white shadow-lg" 
                : "text-white/70 hover:bg-white/10 hover:text-white"
            )}>
              <item.icon className="h-5 w-5 flex-shrink-0" />
              {!collapsed && item.label}
            </a>
          </Link>
        ))}
      </nav>

      {/* Spacer */}
      <div className="flex-1" />

      {/* User Menu - Bottom */}
      <div className={cn(
        "border-t border-white/10 transition-all bg-gradient-to-t from-[#0F2438] to-transparent",
        collapsed ? "px-2 py-3" : "p-4"
      )}>
        <UserMenu collapsed={collapsed} />
      </div>
    </aside>
  );
}

function UserMenu({ collapsed }: { collapsed: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "flex items-center rounded-lg hover:bg-white/10 transition-all w-full",
          collapsed ? "justify-center h-10 w-10 mx-auto" : "gap-3 p-2.5"
        )}
      >
        <Avatar className="h-9 w-9 border-2 border-white/20 flex-shrink-0 ring-2 ring-white/10">
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback className="bg-gradient-to-br from-[#2EC4B6] to-[#1F8A70] text-white font-bold">JD</AvatarFallback>
        </Avatar>
        {!collapsed && (
          <div className="flex-1 min-w-0 text-left">
            <p className="text-sm font-semibold text-white truncate">João Dev</p>
            <p className="text-xs text-white/50 truncate">joao@squadra.com</p>
          </div>
        )}
      </button>

      {open && !collapsed && (
        <div className="absolute bottom-full left-0 right-0 mb-2 bg-gradient-to-b from-[#1F3A5F] to-[#0F2438] border border-white/10 rounded-lg shadow-2xl overflow-hidden z-50 backdrop-blur-sm">
          <button 
            className="w-full flex items-center gap-2 px-4 py-2.5 text-white/70 hover:text-white hover:bg-white/10 transition-colors text-sm border-b border-white/10"
            onClick={() => setOpen(false)}
            data-testid="button-view-profile"
          >
            <User className="h-4 w-4" />
            Ver Perfil
          </button>
          <button 
            className="w-full flex items-center gap-2 px-4 py-2.5 text-white/70 hover:text-red-300 hover:bg-red-500/20 transition-colors text-sm"
            onClick={() => setOpen(false)}
            data-testid="button-logout"
          >
            <LogOut className="h-4 w-4" />
            Sair
          </button>
        </div>
      )}
    </div>
  );
}

export function Header({ title }: { title?: string }) {
  const { collapsed, setCollapsed } = useSidebar();

  return (
    <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6 sticky top-0 z-40">
      <div className="flex items-center gap-4 flex-1">
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="text-slate-500 hover:text-slate-700 transition-colors p-1"
          title={collapsed ? "Expandir menu" : "Recolher menu"}
          data-testid="button-toggle-sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-display font-bold text-slate-800">{title || "Dashboard"}</h1>
          <Breadcrumb />
        </div>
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
