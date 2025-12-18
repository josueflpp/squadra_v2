import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useState } from "react";
import { Task, USERS, LABELS } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { MessageSquare, Paperclip, CheckSquare } from "lucide-react";
import { CardModal } from "./CardModal";

interface TaskCardProps {
  task: Task;
  onUpdate?: (task: Task) => void;
}

const PRIORITY_INDICATOR: Record<string, string> = {
  low: "from-slate-300/40 to-slate-200/40",
  medium: "from-blue-300/40 to-blue-200/40",
  high: "from-amber-300/40 to-amber-200/40",
  urgent: "from-red-300/40 to-red-200/40",
};

const PRIORITY_DOT: Record<string, string> = {
  low: "bg-slate-400",
  medium: "bg-blue-500",
  high: "bg-amber-500",
  urgent: "bg-red-500",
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
        className="opacity-25 bg-white border-2 border-dashed border-primary/40 h-[115px] rounded-xl"
      />
    );
  }

  const hasMetadata = task.description || task.comments || task.checklist;

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        className="group mb-3 relative"
      >
        <Card 
          className={cn(
            "cursor-pointer border border-slate-200/80 bg-white hover:border-slate-300 hover:shadow-lg transition-all duration-200 overflow-hidden",
            "shadow-sm hover:shadow-xl"
          )}
          onClick={() => setModalOpen(true)}
          data-testid={`card-${task.id}`}
        >
          {/* Gradient top accent */}
          <div className={cn("h-1 w-full bg-gradient-to-r", PRIORITY_INDICATOR[task.priority])} />

          <CardContent className="p-3.5 space-y-3">
            {/* Header with Priority & Title */}
            <div className="space-y-2">
              {/* Priority Indicator */}
              <div className="flex items-center gap-2">
                <div className={cn("h-2 w-2 rounded-full", PRIORITY_DOT[task.priority])} />
                <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">
                  {task.priority === 'urgent' ? 'Urgente' : 
                   task.priority === 'high' ? 'Alta' : 
                   task.priority === 'medium' ? 'Média' : 'Baixa'}
                </span>
              </div>

              {/* Title */}
              <h4 className="text-sm font-semibold text-slate-900 leading-snug line-clamp-2 tracking-tight">
                {task.title}
              </h4>
            </div>

            {/* Labels Row */}
            {task.labels.length > 0 && (
              <div className="flex gap-1.5 flex-wrap">
                {task.labels.map((labelId) => {
                  const label = LABELS.find((l) => l.id === labelId);
                  if (!label) return null;
                  return (
                    <div
                      key={labelId}
                      className={cn("h-1.5 rounded-full", label.color)}
                      style={{ width: '10px' }}
                      title={label.name}
                    />
                  );
                })}
              </div>
            )}

            {/* Metadata & Assignees */}
            {(hasMetadata || task.assignees.length > 0) && (
              <div className="flex items-center justify-between pt-1">
                {/* Left: Metadata icons */}
                <div className="flex items-center gap-2.5">
                  {task.description && (
                    <div className="text-slate-400 hover:text-slate-600 transition-colors">
                      <Paperclip className="h-3.5 w-3.5" />
                    </div>
                  )}
                  {task.comments && (
                    <div className="flex items-center gap-1 text-slate-400 hover:text-slate-600 transition-colors">
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span className="text-xs font-medium">{task.comments}</span>
                    </div>
                  )}
                  {task.checklist && (
                    <div className={cn(
                      "flex items-center gap-1 transition-colors",
                      task.checklist.completed === task.checklist.total
                        ? "text-green-600"
                        : "text-slate-400 hover:text-slate-600"
                    )}>
                      <CheckSquare className="h-3.5 w-3.5" />
                      <span className="text-xs font-medium">
                        {task.checklist.completed}/{task.checklist.total}
                      </span>
                    </div>
                  )}
                </div>

                {/* Right: Assignees */}
                {task.assignees.length > 0 && (
                  <div className="flex -space-x-1 items-center">
                    {task.assignees.slice(0, 3).map((userId) => {
                      const user = USERS.find((u) => u.id === userId);
                      if (!user) return null;
                      return (
                        <Avatar
                          key={userId}
                          className="h-6 w-6 border-2 border-white ring-1 ring-slate-200 transition-transform group-hover:scale-105"
                        >
                          <AvatarFallback className="text-[9px] font-bold bg-gradient-to-br from-primary/20 to-primary/10 text-primary">
                            {user.initials}
                          </AvatarFallback>
                        </Avatar>
                      );
                    })}
                    {task.assignees.length > 3 && (
                      <div className="h-6 w-6 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[8px] font-bold text-slate-500 ring-1 ring-slate-200">
                        +{task.assignees.length - 3}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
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
