import { SortableContext, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useMemo, useState } from "react";
import { Column, Task, USERS } from "@/lib/data";
import { TaskCard } from "./TaskCard";
import { MoreHorizontal, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CardModal } from "./CardModal";

interface KanbanColumnProps {
  column: Column;
  tasks: Task[];
  onAddTask?: (columnId: string, title: string) => void;
  onUpdateTask?: (task: Task) => void;
}

export function KanbanColumn({ column, tasks, onAddTask, onUpdateTask }: KanbanColumnProps) {
  const tasksIds = useMemo(() => {
    return tasks.map((task) => task.id);
  }, [tasks]);

  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState("");
  const [selectedCard, setSelectedCard] = useState<Task | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: column.id,
    data: {
      type: "Column",
      column,
    },
  });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="bg-slate-100/50 border-2 border-dashed border-slate-300 w-[280px] h-[500px] rounded-xl flex-shrink-0 opacity-50"
      />
    );
  }

  const handleCreateCard = () => {
    if (!newCardTitle.trim()) return;

    const newTask: Task = {
      id: `t${Date.now()}`,
      columnId: column.id,
      title: newCardTitle,
      priority: "medium",
      assignees: [],
      labels: [],
      createdAt: new Date().toISOString(),
    };

    setSelectedCard(newTask);
    setModalOpen(true);
    setNewCardTitle("");
    setIsAddingCard(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleCreateCard();
    } else if (e.key === "Escape") {
      setIsAddingCard(false);
      setNewCardTitle("");
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="w-[280px] flex flex-col h-full max-h-full flex-shrink-0"
    >
      {/* Column Header */}
      <div
        {...attributes}
        {...listeners}
        className="flex items-center justify-between p-3 cursor-grab active:cursor-grabbing group"
      >
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-slate-700 text-sm font-display tracking-tight">
            {column.title}
          </h3>
          <span className="bg-slate-200 text-slate-600 text-xs font-semibold px-2 py-0.5 rounded-full">
            {tasks.length}
          </span>
        </div>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-6 w-6 text-slate-400 hover:text-slate-700"
            onClick={() => setIsAddingCard(true)}
            data-testid={`button-add-card-${column.id}`}
          >
            <Plus className="h-3 w-3" />
          </Button>
          <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-400 hover:text-slate-700">
            <MoreHorizontal className="h-3 w-3" />
          </Button>
        </div>
      </div>

      {/* Column Body */}
      <div className="flex-1 overflow-y-auto px-2 pb-2 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
        <SortableContext items={tasksIds}>
          <div className="flex flex-col min-h-[100px]">
            {tasks.map((task) => (
              <TaskCard 
                key={task.id} 
                task={task}
                onUpdate={onUpdateTask}
              />
            ))}
          </div>
        </SortableContext>
        
        {!isAddingCard ? (
          <Button 
            variant="ghost" 
            className="w-full justify-start text-slate-500 hover:text-slate-700 hover:bg-slate-100/50 mt-1 h-9 text-sm"
            onClick={() => setIsAddingCard(true)}
            data-testid={`button-add-card-form-${column.id}`}
          >
            <Plus className="h-4 w-4 mr-2" />
            Adicionar cartão
          </Button>
        ) : (
          <div className="mt-2 space-y-2">
            <Input
              placeholder="Título do cartão..."
              value={newCardTitle}
              onChange={(e) => setNewCardTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              data-testid={`input-card-title-${column.id}`}
              className="text-sm"
            />
            <div className="flex gap-2">
              <Button 
                size="sm" 
                onClick={handleCreateCard}
                className="flex-1 bg-primary hover:bg-primary/90 h-8"
                data-testid={`button-confirm-card-${column.id}`}
              >
                Adicionar
              </Button>
              <Button 
                size="sm" 
                variant="ghost"
                onClick={() => {
                  setIsAddingCard(false);
                  setNewCardTitle("");
                }}
                className="h-8 px-2"
                data-testid={`button-cancel-card-${column.id}`}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      <CardModal 
        task={selectedCard} 
        open={modalOpen} 
        onOpenChange={setModalOpen}
        onUpdate={onUpdateTask}
      />
    </div>
  );
}
