import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useState } from "react";
import { Task, USERS, LABELS } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { MessageSquare, Paperclip, CheckSquare, Calendar } from "lucide-react";
import { CardModal } from "./CardModal";

interface TaskCardProps {
  task: Task;
  onUpdate?: (task: Task) => void;
}

const PRIORITY_COLORS: Record<string, string> = {
  low: "bg-slate-100 text-slate-600 border-l-4 border-slate-300",
  medium: "bg-blue-50 text-blue-700 border-l-4 border-blue-400",
  high: "bg-orange-50 text-orange-700 border-l-4 border-orange-400",
  urgent: "bg-red-50 text-red-700 border-l-4 border-red-400",
};

export function TaskCard({ task, onUpdate }: TaskCardProps) {
  const [modalOpen, setModalOpen] = useState(false);

  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: {
      type: "Task",
      task,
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
        className="opacity-30 bg-slate-50 border-2 border-dashed border-primary/50 h-[120px] rounded-lg"
      />
    );
  }

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        className="group mb-3 relative"
      >
        <Card 
          className={cn("hover:shadow-lg transition-all cursor-pointer border shadow-md", PRIORITY_COLORS[task.priority])}
          onClick={() => setModalOpen(true)}
          data-testid={`card-${task.id}`}
        >
          <CardContent className="p-3 space-y-2.5">
            {/* Priority Badge */}
            <div className="flex items-center justify-between">
              <span className={cn("text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded", 
                task.priority === 'urgent' ? 'bg-red-600 text-white' : 
                task.priority === 'high' ? 'bg-orange-600 text-white' :
                task.priority === 'medium' ? 'bg-blue-600 text-white' :
                'bg-slate-400 text-white'
              )}>
                {task.priority}
              </span>
            </div>

            {/* Title */}
            <div>
              <h4 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                {task.title}
              </h4>
            </div>

            {/* Labels */}
            {task.labels.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {task.labels.map((labelId) => {
                  const label = LABELS.find((l) => l.id === labelId);
                  if (!label) return null;
                  return (
                    <div key={labelId} className={cn("h-2 w-6 rounded-full", label.color)} title={label.name} />
                  );
                })}
              </div>
            )}

            {/* Metadata Row */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2 text-slate-500">
                {task.description && <Paperclip className="h-3.5 w-3.5" />}
                {task.comments && (
                  <div className="flex items-center gap-0.5 text-xs">
                    <MessageSquare className="h-3.5 w-3.5" />
                    {task.comments}
                  </div>
                )}
                {task.checklist && (
                  <div className={cn("flex items-center gap-0.5 text-xs font-bold", task.checklist.completed === task.checklist.total ? "text-green-600" : "text-slate-500")}>
                    <CheckSquare className="h-3.5 w-3.5" />
                    {task.checklist.completed}/{task.checklist.total}
                  </div>
                )}
              </div>

              {/* Assignees - Prioritized */}
              {task.assignees.length > 0 && (
                <div className="flex -space-x-1.5 items-center">
                  {task.assignees.slice(0, 3).map((userId) => {
                    const user = USERS.find((u) => u.id === userId);
                    if (!user) return null;
                    return (
                      <Avatar key={userId} className="h-5 w-5 border-2 border-white ring-1 ring-slate-200">
                        <AvatarFallback className="text-[8px] font-bold bg-primary/20 text-primary">
                          {user.initials}
                        </AvatarFallback>
                      </Avatar>
                    );
                  })}
                  {task.assignees.length > 3 && (
                    <span className="text-[9px] font-bold text-slate-500">+{task.assignees.length - 3}</span>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <CardModal 
        task={task} 
        open={modalOpen} 
        onOpenChange={setModalOpen}
        onUpdate={onUpdate}
      />
    </>
  );
}
