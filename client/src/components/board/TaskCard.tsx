import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useState } from "react";
import { Task, USERS, LABELS } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { MessageSquare, Paperclip, CheckSquare } from "lucide-react";
import { CardModal } from "./CardModal";

interface TaskCardProps {
  task: Task;
  onUpdate?: (task: Task) => void;
}

const PRIORITY_COLORS: Record<string, string> = {
  low: "bg-slate-200 text-slate-700",
  medium: "bg-blue-100 text-blue-700",
  high: "bg-orange-100 text-orange-700",
  urgent: "bg-red-100 text-red-700",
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
        className="opacity-30 bg-slate-50 border-2 border-dashed border-primary/50 h-[100px] rounded-lg"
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
          className="hover:shadow-md transition-shadow cursor-pointer border-slate-200 shadow-sm bg-white"
          onClick={() => setModalOpen(true)}
          data-testid={`card-${task.id}`}
        >
          <CardContent className="p-3 space-y-3">
            {/* Labels & Priority */}
            <div className="flex flex-wrap gap-1 mb-1">
              {task.priority && (
                <span className={cn("text-[10px] px-1.5 py-0.5 rounded font-medium uppercase tracking-wider", PRIORITY_COLORS[task.priority])}>
                  {task.priority}
                </span>
              )}
              {task.labels.map((labelId) => {
                const label = LABELS.find((l) => l.id === labelId);
                if (!label) return null;
                return (
                  <div key={labelId} className={cn("h-1.5 w-8 rounded-full", label.color)} title={label.name} />
                );
              })}
            </div>

            {/* Title */}
            <h4 className="text-sm font-medium text-slate-800 leading-snug">
              {task.title}
            </h4>

            {/* Footer: Metadata & Assignees */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-3 text-slate-400">
                {task.description && <div className="flex items-center gap-1 text-xs"><Paperclip className="h-3 w-3" /></div>}
                {task.comments && <div className="flex items-center gap-1 text-xs"><MessageSquare className="h-3 w-3" /> {task.comments}</div>}
                {task.checklist && (
                  <div className={cn("flex items-center gap-1 text-xs", task.checklist.completed === task.checklist.total ? "text-green-600" : "")}>
                    <CheckSquare className="h-3 w-3" /> 
                    {task.checklist.completed}/{task.checklist.total}
                  </div>
                )}
              </div>

              <div className="flex -space-x-1.5">
                {task.assignees.map((userId) => {
                  const user = USERS.find((u) => u.id === userId);
                  if (!user) return null;
                  return (
                    <Avatar key={userId} className="h-5 w-5 border border-white">
                      <AvatarFallback className="text-[9px] bg-slate-100 text-slate-600 font-bold">
                        {user.initials}
                      </AvatarFallback>
                    </Avatar>
                  );
                })}
              </div>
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
