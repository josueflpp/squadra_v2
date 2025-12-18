import { useState } from "react";
import { Task, USERS } from "@/lib/data";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Tab, Tabs } from "@/components/ui/tabs";
import { 
  X, 
  Users, 
  AlertCircle, 
  Calendar, 
  Paperclip, 
  CheckSquare, 
  MessageSquare,
  History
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

export function CardModal({ task, open, onOpenChange, onUpdate }: CardModalProps) {
  const [title, setTitle] = useState(task?.title || "");
  const [description, setDescription] = useState(task?.description || "");
  const [priority, setPriority] = useState(task?.priority || "medium");
  const [selectedTab, setSelectedTab] = useState("details");

  if (!task) return null;

  const handleSave = () => {
    if (onUpdate) {
      onUpdate({
        ...task,
        title,
        description,
        priority,
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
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
            <Tabs defaultValue={selectedTab} onValueChange={setSelectedTab} className="w-full">
              <div className="flex gap-2 border-b border-slate-200 mb-4">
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
                  Comentários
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
                <div className="space-y-3" data-testid="panel-checklist">
                  {task.checklist && (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Progresso</span>
                        <span className="text-sm text-slate-500">
                          {task.checklist.completed}/{task.checklist.total}
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all"
                          style={{
                            width: `${(task.checklist.completed / task.checklist.total) * 100}%`,
                          }}
                        />
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Comments Tab */}
              {selectedTab === "comments" && (
                <div className="space-y-4" data-testid="panel-comments">
                  <div className="space-y-2">
                    <Label>Adicionar comentário</Label>
                    <Textarea placeholder="Digite seu comentário..." className="min-h-20" data-testid="textarea-comment" />
                    <Button size="sm" className="bg-primary hover:bg-primary/90" data-testid="button-add-comment">
                      Comentar
                    </Button>
                  </div>
                  {task.comments && (
                    <div className="text-sm text-slate-500 italic">
                      {task.comments} comentário(s)
                    </div>
                  )}
                </div>
              )}

              {/* History Tab */}
              {selectedTab === "history" && (
                <div className="space-y-2" data-testid="panel-history">
                  <div className="text-sm text-slate-500 italic">
                    Cartão criado em {new Date(task.createdAt).toLocaleDateString("pt-BR")}
                  </div>
                </div>
              )}
            </Tabs>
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
              <div className="space-y-2">
                {task.assignees.map((userId) => {
                  const user = USERS.find((u) => u.id === userId);
                  if (!user) return null;
                  return (
                    <div
                      key={userId}
                      className="flex items-center justify-between p-2 bg-slate-50 rounded-lg border border-slate-200"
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
                      <button className="text-slate-400 hover:text-slate-600 transition-colors">
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <Separator />

            {/* Datas */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Datas
              </Label>
              <div className="space-y-2">
                <div>
                  <span className="text-xs text-slate-500">Início</span>
                  <Input type="date" size="sm" className="text-sm" data-testid="input-date-start" />
                </div>
                <div>
                  <span className="text-xs text-slate-500">Vencimento</span>
                  <Input type="date" size="sm" className="text-sm" data-testid="input-date-due" />
                </div>
              </div>
            </div>

            <Separator />

            {/* Attachments */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Paperclip className="h-4 w-4" />
                Anexos
              </Label>
              <Button variant="outline" size="sm" className="w-full justify-start text-slate-500" data-testid="button-add-attachment">
                <Paperclip className="h-3 w-3 mr-2" />
                Adicionar anexo
              </Button>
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
