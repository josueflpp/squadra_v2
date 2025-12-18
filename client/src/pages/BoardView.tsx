import { useState, useEffect } from "react";
import { useParams } from "wouter";
import { BOARDS, COLUMNS, TASKS, Board, Column, Task } from "@/lib/data";
import { useSidebar } from "@/lib/sidebar-context";
import { Sidebar, Header } from "@/components/layout/AppLayout";
import { cn } from "@/lib/utils";
import { KanbanBoard } from "@/components/board/KanbanBoard";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Filter, UserPlus, MoreHorizontal, Plus } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function BoardView() {
  const { collapsed } = useSidebar();
  const params = useParams<{ id: string }>();
  const [board, setBoard] = useState<Board | null>(null);
  const [columns, setColumns] = useState<Column[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [columnName, setColumnName] = useState("");
  const [openNewColumn, setOpenNewColumn] = useState(false);

  useEffect(() => {
    if (params.id) {
      const foundBoard = BOARDS.find((b) => b.id === params.id);
      if (foundBoard) {
        setBoard(foundBoard);
        setColumns(COLUMNS.filter(c => c.boardId === params.id).sort((a, b) => a.order - b.order));
        const boardColumnIds = COLUMNS.filter(c => c.boardId === params.id).map(c => c.id);
        setTasks(TASKS.filter(t => boardColumnIds.includes(t.columnId)));
      }
    }
  }, [params.id]);

  const handleAddTask = (columnId: string, title: string) => {
    const newTask: Task = {
      id: `t${Date.now()}`,
      columnId,
      title,
      priority: "medium",
      assignees: [],
      labels: [],
      createdAt: new Date().toISOString(),
    };
    setTasks([...tasks, newTask]);
  };

  const handleUpdateTask = (updatedTask: Task) => {
    setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
  };

  const handleUpdateColumn = (updatedColumn: Column) => {
    setColumns(columns.map(c => c.id === updatedColumn.id ? updatedColumn : c));
  };

  const handleCreateColumn = () => {
    if (!columnName.trim() || !board) return;

    const newColumn: Column = {
      id: `c${Date.now()}`,
      boardId: board.id,
      title: columnName,
      order: columns.length,
    };

    setColumns([...columns, newColumn]);
    setColumnName("");
    setOpenNewColumn(false);
  };

  if (!board) return <div>Carregando...</div>;

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar />
      <div className={cn("flex-1 flex flex-col h-full overflow-hidden transition-all duration-300", collapsed ? "ml-20" : "ml-64")}>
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
               <button className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 border-2 border-white text-xs font-medium" data-testid="button-add-members">
                 +2
               </button>
             </div>
             
             <Separator orientation="vertical" className="h-6" />
             
             <Button variant="outline" size="sm" className="h-8 text-xs gap-2" data-testid="button-filter">
               <Filter className="h-3 w-3" />
               Filtrar
             </Button>
             
             <div className="flex items-center gap-2">
                {['Todos', 'Meus cards', 'Urgente'].map(filter => (
                  <button key={filter} className="text-xs font-medium text-slate-500 hover:text-slate-800 px-2 py-1 rounded hover:bg-slate-100" data-testid={`button-filter-${filter.toLowerCase()}`}>
                    {filter}
                  </button>
                ))}
             </div>
           </div>

           <div className="flex items-center gap-2">
             <Button variant="ghost" size="sm" className="h-8 text-slate-500">
                <MoreHorizontal className="h-4 w-4" />
             </Button>
             <Button size="sm" className="h-8 gap-2 bg-primary hover:bg-primary/90" data-testid="button-invite">
                <UserPlus className="h-3 w-3" />
                Convidar
             </Button>
           </div>
        </div>

        {/* Board Content */}
        <div className="flex-1 overflow-hidden p-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center relative">
          <div className="absolute inset-0 bg-slate-100/90 backdrop-blur-[2px]"></div>
          <div className="relative z-10 h-full pt-6 pb-6 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-x-auto">
              <div className="flex h-full gap-4 px-8 min-w-max">
                <KanbanBoard 
                  columns={columns} 
                  tasks={tasks}
                  setColumns={setColumns}
                  setTasks={setTasks}
                  onAddTask={handleAddTask}
                  onUpdateTask={handleUpdateTask}
                  onUpdateColumn={handleUpdateColumn}
                />
                
                {/* Add Column Button - Always at the end */}
                <Dialog open={openNewColumn} onOpenChange={setOpenNewColumn}>
                  <DialogTrigger asChild>
                    <button className="w-[280px] flex-shrink-0 h-12 rounded-lg border-2 border-dashed border-slate-300 text-slate-500 font-medium hover:bg-slate-100 hover:text-slate-700 hover:border-slate-400 transition-colors flex items-center justify-center gap-2 mt-3 mx-4" data-testid="button-add-column">
                      <Plus className="h-5 w-5" />
                      Adicionar lista
                    </button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Criar nova lista</DialogTitle>
                      <DialogDescription>
                        Adicione uma nova coluna ao seu quadro
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="col-name">Nome da Lista</Label>
                        <Input
                          id="col-name"
                          placeholder="Ex: Em Revisão"
                          value={columnName}
                          onChange={(e) => setColumnName(e.target.value)}
                          data-testid="input-column-name"
                        />
                      </div>
                      <Button
                        onClick={handleCreateColumn}
                        className="w-full bg-primary hover:bg-primary/90"
                        data-testid="button-create-column"
                      >
                        Criar Lista
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
