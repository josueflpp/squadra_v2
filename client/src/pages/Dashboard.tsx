import { Link } from "wouter";
import { BOARDS, USERS } from "@/lib/data";
import { Sidebar, Header } from "@/components/layout/AppLayout";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Clock, Star, MoreHorizontal } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 ml-64">
        <Header title="Meus Projetos" />
        
        <main className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BOARDS.map((board) => (
              <Link key={board.id} href={`/board/${board.id}`}>
                <a className="block group">
                  <Card className="h-full hover:shadow-lg transition-all duration-300 border-none shadow-sm overflow-hidden group-hover:-translate-y-1">
                    <div className={`h-32 ${board.color} relative p-6 flex flex-col justify-between`}>
                      <div className="flex justify-between items-start">
                        <span className="bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded text-xs font-medium">
                          Projeto
                        </span>
                        <button className="text-white/70 hover:text-white transition-colors">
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
                        <span>2d</span>
                      </div>
                    </CardFooter>
                  </Card>
                </a>
              </Link>
            ))}

            {/* Create New Board Card */}
            <button className="h-full min-h-[200px] border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center text-slate-400 hover:border-primary hover:text-primary hover:bg-primary/5 transition-all group">
              <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center mb-3 group-hover:bg-primary/10 transition-colors">
                <span className="text-2xl font-light">+</span>
              </div>
              <span className="font-medium">Criar novo quadro</span>
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
