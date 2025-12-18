import { USERS, BOARDS, COLUMNS, TASKS } from "@/lib/data";
import { useSidebar } from "@/lib/sidebar-context";
import { Sidebar, Header } from "@/components/layout/AppLayout";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Mail, Briefcase } from "lucide-react";

export default function Team() {
  const { collapsed } = useSidebar();

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className={cn("flex-1 transition-all duration-300", collapsed ? "ml-20" : "ml-64")}>
        <Header title="Equipe" />
        
        <main className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {USERS.map((user) => {
              // Find projects this user is part of
              const userProjects = BOARDS.filter(board => 
                board.members.includes(user.id)
              );

              return (
                <Card key={user.id} className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12 border-2 border-primary/10">
                        <AvatarImage src={`https://github.com/${user.initials.toLowerCase()}.png`} />
                        <AvatarFallback className="bg-primary/10 text-primary font-bold">
                          {user.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <CardTitle className="text-lg">{user.name}</CardTitle>
                        <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                          <Mail className="h-4 w-4" />
                          <span>{user.name.toLowerCase().replace(/\s+/g, '.')}@squadra.com</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Briefcase className="h-4 w-4 text-slate-500" />
                        <h4 className="text-sm font-semibold text-slate-700">Projetos</h4>
                        <Badge variant="secondary" className="ml-auto">
                          {userProjects.length}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        {userProjects.length > 0 ? (
                          userProjects.map((project) => {
                            const projectTasks = TASKS.filter(t => 
                              COLUMNS.filter(c => c.boardId === project.id)
                                .map(c => c.id)
                                .includes(t.columnId)
                            );
                            const assignedTasks = projectTasks.filter(t => 
                              t.assignees.includes(user.id)
                            );

                            return (
                              <div 
                                key={project.id} 
                                className="p-3 bg-slate-50 rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors"
                              >
                                <div className="flex items-start justify-between">
                                  <div>
                                    <p className="font-medium text-sm text-slate-800">
                                      {project.title}
                                    </p>
                                    <p className="text-xs text-slate-500 mt-1">
                                      {projectTasks.length} tarefas no projeto
                                    </p>
                                  </div>
                                  <Badge 
                                    variant="outline" 
                                    className="text-primary border-primary/30 bg-primary/5"
                                  >
                                    {assignedTasks.length} tarefas
                                  </Badge>
                                </div>
                              </div>
                            );
                          })
                        ) : (
                          <p className="text-sm text-slate-400 italic">
                            Nenhum projeto ativo
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-200">
                      <p className="text-xs text-slate-500">
                        Total de tarefas atribuídas:{" "}
                        <span className="font-bold text-slate-700">
                          {TASKS.filter(t => t.assignees.includes(user.id)).length}
                        </span>
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}
