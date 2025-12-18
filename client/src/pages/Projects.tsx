import { useState } from "react";
import { Link } from "wouter";
import { BOARDS, USERS, COLUMNS, TASKS } from "@/lib/data";
import { useSidebar } from "@/lib/sidebar-context";
import { Sidebar, Header } from "@/components/layout/AppLayout";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Clock, Star, MoreHorizontal, Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function Projects() {
  const [boards, setBoards] = useState(BOARDS);
  const [projectName, setProjectName] = useState("");
  const [projectDesc, setProjectDesc] = useState("");
  const [open, setOpen] = useState(false);

  const handleCreateProject = () => {
    if (!projectName.trim()) return;

    const newProject = {
      id: `b${Date.now()}`,
      title: projectName,
      description: projectDesc,
      color: "bg-gradient-to-r from-indigo-600 to-purple-900",
      members: [],
      createdAt: new Date().toISOString(),
    };

    setBoards([...boards, newProject]);
    setProjectName("");
    setProjectDesc("");
    setOpen(false);
  };

  const { collapsed } = useSidebar();

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className={cn("flex-1 transition-all duration-300", collapsed ? "ml-20" : "ml-64")}>
        <Header title="Meus Projetos" />
        
        <main className="p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold font-display text-slate-800">Projetos Ativos</h2>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90">
                  <Plus className="h-4 w-4" />
                  Novo Projeto
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Criar novo projeto</DialogTitle>
                  <DialogDescription>
                    Comece um novo projeto para organizar suas tarefas
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome do Projeto</Label>
                    <Input
                      id="name"
                      placeholder="Ex: Website Redesign"
                      value={projectName}
                      onChange={(e) => setProjectName(e.target.value)}
                      data-testid="input-project-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="desc">Descrição</Label>
                    <Textarea
                      id="desc"
                      placeholder="Descreva o objetivo do projeto..."
                      value={projectDesc}
                      onChange={(e) => setProjectDesc(e.target.value)}
                      data-testid="textarea-project-desc"
                    />
                  </div>
                  <Button
                    onClick={handleCreateProject}
                    className="w-full bg-primary hover:bg-primary/90"
                    data-testid="button-create-project"
                  >
                    Criar Projeto
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {boards.map((board) => (
              <Link key={board.id} href={`/board/${board.id}`}>
                <a className="block group">
                  <Card className="h-full hover:shadow-lg transition-all duration-300 border-none shadow-sm overflow-hidden group-hover:-translate-y-1">
                    <div className={`h-32 ${board.color} relative p-6 flex flex-col justify-between`}>
                      <div className="flex justify-between items-start">
                        <span className="bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded text-xs font-medium">
                          Projeto
                        </span>
                        <button className="text-white/70 hover:text-white transition-colors" data-testid={`button-star-${board.id}`}>
                          <Star className="h-4 w-4" />
                        </button>
                      </div>
                      <h3 className="text-white font-display font-bold text-lg leading-tight truncate">
                        {board.title}
                      </h3>
                    </div>
                    
                    <CardContent className="pt-4 pb-2">
                      <p className="text-slate-500 text-sm line-clamp-2">
                        {board.description}
                      </p>
                      <div className="mt-3 text-xs text-slate-400">
                        {COLUMNS.filter(c => c.boardId === board.id).length} listas •{" "}
                        {TASKS.filter(t => COLUMNS.filter(c => c.boardId === board.id).map(c => c.id).includes(t.columnId)).length} tarefas
                      </div>
                    </CardContent>
                    
                    <CardFooter className="flex justify-between items-center border-t border-slate-100 pt-4 mt-auto">
                      <div className="flex -space-x-2">
                        {board.members.map((memberId) => {
                          const user = USERS.find(u => u.id === memberId);
                          if (!user) return null;
                          return (
                            <Avatar key={memberId} className="h-7 w-7 border-2 border-white">
                              <AvatarFallback className="bg-slate-200 text-xs text-slate-600">
                                {user.initials}
                              </AvatarFallback>
                            </Avatar>
                          );
                        })}
                      </div>
                      <div className="flex items-center text-slate-400 text-xs gap-1">
                        <Clock className="h-3 w-3" />
                        <span>Recente</span>
                      </div>
                    </CardFooter>
                  </Card>
                </a>
              </Link>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
