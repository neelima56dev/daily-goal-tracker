'use client';

import { useState } from 'react';
import type { Task } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Pencil, Trash2, Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TaskItemProps {
  task: Task;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onEditTask: (id: string, newText: string) => void;
}

export default function TaskItem({
  task,
  onToggleTask,
  onDeleteTask,
  onEditTask,
}: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleEdit = () => {
    if (isEditing && editText.trim()) {
      onEditTask(task.id, editText.trim());
    }
    setIsEditing(!isEditing);
  };
  
  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditText(task.text);
  };

  return (
    <Card className={cn("task-item w-full transition-all duration-300 hover:shadow-lg", task.completed ? 'bg-primary/20 border-transparent' : 'bg-card')}>
      <CardContent className="p-3 flex items-center gap-3">
        <Checkbox
          id={task.id}
          checked={task.completed}
          onCheckedChange={() => onToggleTask(task.id)}
          aria-label={`Mark task ${task.text} as ${task.completed ? 'incomplete' : 'complete'}`}
        />
        {isEditing ? (
          <Input 
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="flex-grow bg-background"
            onKeyDown={(e) => e.key === 'Enter' && handleEdit()}
          />
        ) : (
          <label
            htmlFor={task.id}
            className={cn("flex-grow cursor-pointer task-text", task.completed && "completed")}
          >
            {task.text}
          </label>
        )}

        <div className="flex items-center gap-1">
          {isEditing ? (
             <>
              <Button variant="ghost" size="icon" onClick={handleEdit} aria-label="Save changes">
                <Check className="h-4 w-4 text-green-500" />
              </Button>
              <Button variant="ghost" size="icon" onClick={handleCancelEdit} aria-label="Cancel editing">
                <X className="h-4 w-4 text-red-500" />
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="icon" onClick={() => setIsEditing(true)} aria-label="Edit task">
                <Pencil className="h-4 w-4 text-muted-foreground hover:text-accent" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => onDeleteTask(task.id)} aria-label="Delete task">
                <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
