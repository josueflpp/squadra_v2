import { useState, useEffect } from "react";
import { Task, USERS } from "@/lib/data";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { 
  X, 
  Users, 
  AlertCircle, 
  Calendar, 
  Paperclip, 
  CheckSquare, 
  MessageSquare,
  History,
  Plus,
  Trash2
} from "lucide-react";
import { cn } from "@/lib/utils";

interface CardModalProps {
  task: Task | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdate?: (task: Task) => void;
}

const PRIORITY_COLORS: Record<string, string> = {
  low: "bg-slate-200 text-slate-700",
  medium: "bg-blue-100 text-blue-700",
  high: "bg-orange-100 text-orange-700",
  urgent: "bg-red-100 text-red-700",
};

interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
}

interface Comment {
  id: string;
  author: string;
  text: string;
  timestamp: string;
}

interface HistoryEntry {
  id: string;
  action: string;
  timestamp: string;
}

export function CardModal({ task, open, onOpenChange, onUpdate }: CardModalProps) {
  const [title, setTitle] = useState(task?.title || "");
  const [description, setDescription] = useState(task?.description || "");
  const [priority, setPriority] = useState(task?.priority || "medium");
  const [assignees, setAssignees] = useState<string[]>(task?.assignees || []);
  const [selectedTab, setSelectedTab] = useState("details");
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>([
    { id: "1", text: "Criar mockups", completed: true },
    { id: "2", text: "Validar com cliente", completed: false },
    { id: "3", text: "Implementar feedback", completed: false },
  ]);
  const [newChecklistItem, setNewChecklistItem] = useState("");
  const [comments, setComments] = useState<Comment[]>([
    {
      id: "1",
      author: "Ana Silva",
      text: "Precisamos revisar isso com a equipe de design",
      timestamp: "2 horas atrás",
    },
    {
      id: "2",
      author: "Carlos Souza",
      text: "Concordo, vou agendar uma reunião",
      timestamp: "1 hora atrás",
    },
  ]);
  const [newComment, setNewComment] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([
    { id: "1", action: "Cartão criado", timestamp: "2 dias atrás" },
    { id: "2", action: "Prioridade alterada para Alta", timestamp: "1 dia atrás" },
    { id: "3", action: "Ana Silva atribuída", timestamp: "12 horas atrás" },
  ]);
  const [selectedAssigneeToAdd, setSelectedAssigneeToAdd] = useState("");

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || "");
      setPriority(task.priority);
      setAssignees(task.assignees);
    }
  }, [task, open]);

  if (!task) return null;

  const handleSave = () => {
    const updatedTask: Task = {
      ...task,
      title,
      description,
      priority,
      assignees,
      checklist: {
        total: checklistItems.length,
        completed: checklistItems.filter((item) => item.completed).length,
      },
      comments: comments.length,
    };
    
    if (onUpdate) {
      onUpdate(updatedTask);
    }
    
    // Add to history
    const newHistoryEntry: HistoryEntry = {
      id: Date.now().toString(),
      action: "Alterações salvas",
      timestamp: "agora",
    };
    setHistory([newHistoryEntry, ...history]);
    
    onOpenChange(false);
  };

  const handleAddChecklistItem = () => {
    if (!newChecklistItem.trim()) return;
    
    const newItem: ChecklistItem = {
      id: Date.now().toString(),
      text: newChecklistItem,
      completed: false,
    };
    
    setChecklistItems([...checklistItems, newItem]);
    setNewChecklistItem("");
    
    setHistory([
      {
        id: Date.now().toString(),
        action: `Item adicionado ao checklist: "${newChecklistItem}"`,
        timestamp: "agora",
      },
      ...history,
    ]);
  };

  const handleToggleChecklistItem = (id: string) => {
    const updated = checklistItems.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setChecklistItems(updated);
    
    const item = checklistItems.find((i) => i.id === id);
    setHistory([
      {
        id: Date.now().toString(),
        action: `Item "${item?.text}" marcado como ${!item?.completed ? "concluído" : "pendente"}`,
        timestamp: "agora",
      },
      ...history,
    ]);
  };

  const handleDeleteChecklistItem = (id: string) => {
    const item = checklistItems.find((i) => i.id === id);
    setChecklistItems(checklistItems.filter((item) => item.id !== id));
    
    setHistory([
      {
        id: Date.now().toString(),
        action: `Item removido: "${item?.text}"`,
        timestamp: "agora",
      },
      ...history,
    ]);
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    
    const comment: Comment = {
      id: Date.now().toString(),
      author: "João Dev",
      text: newComment,
      timestamp: "agora",
    };
    
    setComments([...comments, comment]);
    setNewComment("");
    
    setHistory([
      {
        id: Date.now().toString(),
        action: "Novo comentário adicionado",
        timestamp: "agora",
      },
      ...history,
    ]);
  };

  const handleAddAssignee = () => {
    if (!selectedAssigneeToAdd || assignees.includes(selectedAssigneeToAdd)) return;
    
    const user = USERS.find((u) => u.id === selectedAssigneeToAdd);
    setAssignees([...assignees, selectedAssigneeToAdd]);
    setSelectedAssigneeToAdd("");
    
    setHistory([
      {
        id: Date.now().toString(),
        action: `${user?.name} atribuído ao cartão`,
        timestamp: "agora",
      },
      ...history,
    ]);
  };

  const handleRemoveAssignee = (userId: string) => {
    const user = USERS.find((u) => u.id === userId);
    setAssignees(assignees.filter((id) => id !== userId));
    
    setHistory([
      {
        id: Date.now().toString(),
        action: `${user?.name} removido do cartão`,
        timestamp: "agora",
      },
      ...history,
    ]);
  };

  const completedCount = checklistItems.filter((item) => item.completed).length;
  const progressPercent = checklistItems.length > 0 ? (completedCount / checklistItems.length) * 100 : 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="mb-4">
          <DialogTitle className="text-2xl font-bold">{title || "Novo Cartão"}</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="col-span-2 space-y-6">
            {/* Title */}
            <div className="space-y-2">
              <Label>Título</Label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Nome do cartão"
                className="text-lg font-medium"
                data-testid="input-card-title"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label>Descrição</Label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Adicione uma descrição detalhada..."
                className="min-h-24"
                data-testid="textarea-card-description"
              />
            </div>

            <Separator />

            {/* Tabs */}
            <div className="space-y-4">
              <div className="flex gap-2 border-b border-slate-200">
                <button
                  onClick={() => setSelectedTab("checklist")}
                  className={cn(
                    "px-3 py-2 text-sm font-medium border-b-2 transition-colors",
                    selectedTab === "checklist"
                      ? "border-primary text-primary"
                      : "border-transparent text-slate-500 hover:text-slate-700"
                  )}
                  data-testid="tab-checklist"
                >
                  <CheckSquare className="h-4 w-4 inline mr-2" />
                  Checklist
                </button>
                <button
                  onClick={() => setSelectedTab("comments")}
                  className={cn(
                    "px-3 py-2 text-sm font-medium border-b-2 transition-colors",
                    selectedTab === "comments"
                      ? "border-primary text-primary"
                      : "border-transparent text-slate-500 hover:text-slate-700"
                  )}
                  data-testid="tab-comments"
                >
                  <MessageSquare className="h-4 w-4 inline mr-2" />
                  Comentários ({comments.length})
                </button>
                <button
                  onClick={() => setSelectedTab("history")}
                  className={cn(
                    "px-3 py-2 text-sm font-medium border-b-2 transition-colors",
                    selectedTab === "history"
                      ? "border-primary text-primary"
                      : "border-transparent text-slate-500 hover:text-slate-700"
                  )}
                  data-testid="tab-history"
                >
                  <History className="h-4 w-4 inline mr-2" />
                  Histórico
                </button>
              </div>

              {/* Checklist Tab */}
              {selectedTab === "checklist" && (
                <div className="space-y-4" data-testid="panel-checklist">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Progresso</span>
                      <span className="text-sm text-slate-500">
                        {completedCount}/{checklistItems.length}
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    {checklistItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors"
                        data-testid={`checklist-item-${item.id}`}
                      >
                        <input
                          type="checkbox"
                          checked={item.completed}
                          onChange={() => handleToggleChecklistItem(item.id)}
                          className="h-4 w-4 cursor-pointer"
                          data-testid={`checkbox-${item.id}`}
                        />
                        <span
                          className={cn(
                            "flex-1 text-sm",
                            item.completed
                              ? "line-through text-slate-400"
                              : "text-slate-700"
                          )}
                        >
                          {item.text}
                        </span>
                        <button
                          onClick={() => handleDeleteChecklistItem(item.id)}
                          className="text-slate-400 hover:text-red-600 transition-colors"
                          data-testid={`button-delete-item-${item.id}`}
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Input
                      value={newChecklistItem}
                      onChange={(e) => setNewChecklistItem(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleAddChecklistItem();
                      }}
                      placeholder="Adicionar novo item..."
                      className="text-sm"
                      data-testid="input-checklist-item"
                    />
                    <Button
                      onClick={handleAddChecklistItem}
                      size="sm"
                      className="bg-primary hover:bg-primary/90"
                      data-testid="button-add-checklist-item"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Comments Tab */}
              {selectedTab === "comments" && (
                <div className="space-y-4" data-testid="panel-comments">
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {comments.map((comment) => (
                      <div
                        key={comment.id}
                        className="p-3 bg-slate-50 rounded-lg border border-slate-200"
                        data-testid={`comment-${comment.id}`}
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-sm font-medium text-slate-800">
                              {comment.author}
                            </p>
                            <p className="text-xs text-slate-500">{comment.timestamp}</p>
                          </div>
                        </div>
                        <p className="text-sm text-slate-700 mt-2">{comment.text}</p>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <Label>Adicionar comentário</Label>
                    <Textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Digite seu comentário... Pressione Ctrl+Enter para enviar"
                      className="min-h-20"
                      data-testid="textarea-comment"
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && e.ctrlKey) {
                          handleAddComment();
                        }
                      }}
                    />
                    <Button
                      onClick={handleAddComment}
                      size="sm"
                      className="bg-primary hover:bg-primary/90"
                      data-testid="button-add-comment"
                    >
                      Comentar
                    </Button>
                  </div>
                </div>
              )}

              {/* History Tab */}
              {selectedTab === "history" && (
                <div className="space-y-2 max-h-64 overflow-y-auto" data-testid="panel-history">
                  {history.map((entry) => (
                    <div
                      key={entry.id}
                      className="p-2 bg-slate-50 rounded border border-slate-200"
                      data-testid={`history-entry-${entry.id}`}
                    >
                      <div className="flex items-start justify-between">
                        <p className="text-sm text-slate-700">{entry.action}</p>
                        <span className="text-xs text-slate-500">{entry.timestamp}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar - Propriedades */}
          <div className="col-span-1 space-y-4">
            {/* Priority */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                Prioridade
              </Label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as any)}
                className={cn(
                  "w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-medium",
                  PRIORITY_COLORS[priority]
                )}
                data-testid="select-priority"
              >
                <option value="low">Baixa</option>
                <option value="medium">Média</option>
                <option value="high">Alta</option>
                <option value="urgent">Urgente</option>
              </select>
            </div>

            <Separator />

            {/* Assignees */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Atribuir a
              </Label>
              
              {/* Add Assignee Dropdown */}
              <div className="space-y-2">
                <select
                  value={selectedAssigneeToAdd}
                  onChange={(e) => setSelectedAssigneeToAdd(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
                  data-testid="select-add-assignee"
                >
                  <option value="">Adicionar pessoa...</option>
                  {USERS.filter((u) => !assignees.includes(u.id)).map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name}
                    </option>
                  ))}
                </select>
                {selectedAssigneeToAdd && (
                  <Button
                    onClick={handleAddAssignee}
                    size="sm"
                    className="w-full bg-primary hover:bg-primary/90"
                    data-testid="button-confirm-add-assignee"
                  >
                    Adicionar
                  </Button>
                )}
              </div>

              {/* Current Assignees */}
              <div className="space-y-2 mt-4">
                {assignees.map((userId) => {
                  const user = USERS.find((u) => u.id === userId);
                  if (!user) return null;
                  return (
                    <div
                      key={userId}
                      className="flex items-center justify-between p-2 bg-slate-50 rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors"
                      data-testid={`assignee-${userId}`}
                    >
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6 border border-slate-200">
                          <AvatarFallback className="text-xs bg-primary/10 text-primary font-bold">
                            {user.initials}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium">{user.name}</span>
                      </div>
                      <button
                        onClick={() => handleRemoveAssignee(userId)}
                        className="text-slate-400 hover:text-red-600 transition-colors"
                        data-testid={`button-remove-assignee-${userId}`}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <Separator />

            {/* Save Button */}
            <Button onClick={handleSave} className="w-full bg-primary hover:bg-primary/90" data-testid="button-save-card">
              Salvar Alterações
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
