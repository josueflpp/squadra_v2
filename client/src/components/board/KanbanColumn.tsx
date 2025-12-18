import { SortableContext, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useMemo, useState } from "react";
import { Column, Task, USERS } from "@/lib/data";
import { TaskCard } from "./TaskCard";
import { MoreHorizontal, Plus, X, Edit2, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CardModal } from "./CardModal";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

const BACKGROUND_COLORS = [
  { name: "Cinza", bg: "bg-slate-100", label: "bg-slate-100" },
  { name: "Azul", bg: "bg-blue-100", label: "bg-blue-100" },
  { name: "Verde", bg: "bg-green-100", label: "bg-green-100" },
  { name: "Rosa", bg: "bg-pink-100", label: "bg-pink-100" },
  { name: "Roxo", bg: "bg-purple-100", label: "bg-purple-100" },
  { name: "Amarelo", bg: "bg-yellow-100", label: "bg-yellow-100" },
];

interface KanbanColumnProps {
  column: Column;
  tasks: Task[];
  onAddTask?: (columnId: string, title: string) => void;
  onUpdateTask?: (task: Task) => void;
  onUpdateColumn?: (column: Column) => void;
}

export function KanbanColumn({ column, tasks, onAddTask, onUpdateTask, onUpdateColumn }: KanbanColumnProps) {
  const tasksIds = useMemo(() => {
    return tasks.map((task) => task.id);
  }, [tasks]);

  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState("");
  const [selectedCard, setSelectedCard] = useState<Task | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [newColumnName, setNewColumnName] = useState(column.title);
  const [choosingColor, setChoosingColor] = useState(false);
  const [columnBg, setColumnBg] = useState<string>(column.background || "bg-slate-100");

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

  const handleUpdateColumnName = () => {
    if (newColumnName.trim()) {
      const updatedColumn = { ...column, title: newColumnName };
      onUpdateColumn?.(updatedColumn);
      setEditingName(false);
    }
  };

  const handleUpdateColumnBackground = (bgColor: string) => {
    setColumnBg(bgColor);
    const updatedColumn = { ...column, background: bgColor };
    onUpdateColumn?.(updatedColumn);
    setChoosingColor(false);
  };

  const bgColor = columnBg === 'bg-slate-100' ? 'rgba(226,232,240,0.6)' : columnBg === 'bg-blue-100' ? 'rgba(219,234,254,0.6)' : columnBg === 'bg-green-100' ? 'rgba(220,252,231,0.6)' : columnBg === 'bg-pink-100' ? 'rgba(252,231,243,0.6)' : columnBg === 'bg-purple-100' ? 'rgba(243,232,255,0.6)' : 'rgba(254,243,199,0.6)';

  return (
    <div
      ref={setNodeRef}
      style={{ ...style, backgroundColor: bgColor }}
      className={`w-[280px] flex flex-col h-full max-h-full flex-shrink-0 rounded-lg transition-colors`}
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
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-400 hover:text-slate-700" data-testid={`button-column-menu-${column.id}`}>
                <MoreHorizontal className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={() => setEditingName(true)} className="gap-2 cursor-pointer" data-testid={`menu-edit-column-${column.id}`}>
                <Edit2 className="h-4 w-4" />
                <span>Editar nome</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setChoosingColor(true)} className="gap-2 cursor-pointer" data-testid={`menu-change-bg-${column.id}`}>
                <Palette className="h-4 w-4" />
                <span>Alterar background</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Add Card Button - Top (only when no tasks) */}
      {tasks.length === 0 && !isAddingCard && (
        <div className="px-2 pt-2">
          <Button 
            variant="ghost" 
            className="w-full justify-start text-slate-500 hover:text-slate-700 hover:bg-slate-100/50 h-9 text-sm"
            onClick={() => setIsAddingCard(true)}
            data-testid={`button-add-card-form-${column.id}`}
          >
            <Plus className="h-4 w-4 mr-2" />
            Adicionar cartão
          </Button>
        </div>
      )}

      {/* Add Card Input - Top (only when no tasks) */}
      {tasks.length === 0 && isAddingCard && (
        <div className="px-2 pt-2 space-y-2">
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
            
            {/* Add Card Button - Bottom (when tasks exist) */}
            {tasks.length > 0 && !isAddingCard && (
              <Button 
                variant="ghost" 
                className="w-full justify-start text-slate-500 hover:text-slate-700 hover:bg-slate-100/50 mt-1 h-9 text-sm"
                onClick={() => setIsAddingCard(true)}
                data-testid={`button-add-card-form-${column.id}`}
              >
                <Plus className="h-4 w-4 mr-2" />
                Adicionar cartão
              </Button>
            )}
            
            {/* Add Card Input - Bottom (when tasks exist) */}
            {tasks.length > 0 && isAddingCard && (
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
        </SortableContext>
      </div>

      <CardModal 
        task={selectedCard} 
        open={modalOpen} 
        onOpenChange={setModalOpen}
        onUpdate={onUpdateTask}
      />

      <Dialog open={editingName} onOpenChange={setEditingName}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar nome da lista</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="column-name">Nome da lista</Label>
              <Input
                id="column-name"
                value={newColumnName}
                onChange={(e) => setNewColumnName(e.target.value)}
                placeholder="Digite o novo nome"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleUpdateColumnName();
                  if (e.key === "Escape") setEditingName(false);
                }}
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setEditingName(false)}>
                Cancelar
              </Button>
              <Button onClick={handleUpdateColumnName} className="bg-primary hover:bg-primary/90">
                Salvar
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={choosingColor} onOpenChange={setChoosingColor}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Alterar cor de fundo da lista</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-3 gap-3">
            {BACKGROUND_COLORS.map((color) => (
              <button
                key={color.label}
                onClick={() => handleUpdateColumnBackground(color.label)}
                className={`h-16 rounded-lg ${color.bg} border-2 transition-all ${columnBg === color.label ? "border-primary shadow-md" : "border-transparent hover:border-slate-300"}`}
                title={color.name}
                data-testid={`button-color-${color.label}`}
              >
                <span className="text-xs font-medium text-slate-600">{color.name}</span>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
