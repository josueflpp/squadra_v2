import { useState, useEffect } from "react";
import { useParams } from "wouter";
import { BOARDS, COLUMNS, TASKS, Board, Column, Task } from "@/lib/data";
import { Sidebar, Header } from "@/components/layout/AppLayout";
import { KanbanBoard } from "@/components/board/KanbanBoard";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Filter, Search, UserPlus, MoreHorizontal } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function BoardView() {
  const params = useParams<{ id: string }>();
  const [board, setBoard] = useState<Board | null>(null);
  const [columns, setColumns] = useState<Column[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    // Simulate data fetching
    if (params.id) {
      const foundBoard = BOARDS.find((b) => b.id === params.id);
      if (foundBoard) {
        setBoard(foundBoard);
        setColumns(COLUMNS.filter(c => c.boardId === params.id).sort((a, b) => a.order - b.order));
        // In a real app, tasks would be filtered by boardId, but our tasks link to columns which link to boards
        // We'll filter tasks that belong to the columns of this board
        const boardColumnIds = COLUMNS.filter(c => c.boardId === params.id).map(c => c.id);
        setTasks(TASKS.filter(t => boardColumnIds.includes(t.columnId)));
      }
    }
  }, [params.id]);

  if (!board) return <div>Carregando...</div>;

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col h-full overflow-hidden">
        <Header title={board.title} />
        
        {/* Board Toolbar */}
        <div className="h-14 border-b border-border bg-white flex items-center justify-between px-6 flex-shrink-0">
           <div className="flex items-center gap-4">
             <div className="flex items-center -space-x-2">
               {board.members.map(m => (
                 <Avatar key={m} className="h-8 w-8 border-2 border-white">
                   <AvatarFallback className="bg-primary/10 text-primary text-xs">M</AvatarFallback>
                 </Avatar>
               ))}
               <button className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 border-2 border-white text-xs font-medium">
                 +2
               </button>
             </div>
             
             <Separator orientation="vertical" className="h-6" />
             
             <Button variant="outline" size="sm" className="h-8 text-xs gap-2">
               <Filter className="h-3 w-3" />
               Filtrar
             </Button>
             
             <div className="flex items-center gap-2">
                {['Todos', 'Meus cards', 'Urgente'].map(filter => (
                  <button key={filter} className="text-xs font-medium text-slate-500 hover:text-slate-800 px-2 py-1 rounded hover:bg-slate-100">
                    {filter}
                  </button>
                ))}
             </div>
           </div>

           <div className="flex items-center gap-2">
             <Button variant="ghost" size="sm" className="h-8 text-slate-500">
                <MoreHorizontal className="h-4 w-4" />
             </Button>
             <Button size="sm" className="h-8 gap-2 bg-primary hover:bg-primary/90">
                <UserPlus className="h-3 w-3" />
                Convidar
             </Button>
           </div>
        </div>

        {/* Board Content */}
        <div className="flex-1 overflow-hidden p-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center relative">
          <div className="absolute inset-0 bg-slate-100/90 backdrop-blur-[2px]"></div>
          <div className="relative z-10 h-full pt-6">
            <KanbanBoard 
              columns={columns} 
              tasks={tasks}
              setColumns={setColumns}
              setTasks={setTasks}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
