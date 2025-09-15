'use client';

import { useState, type FormEvent } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

interface AddTaskFormProps {
  onAddTask: (text: string) => void;
}

export default function AddTaskForm({ onAddTask }: AddTaskFormProps) {
  const [taskText, setTaskText] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (taskText.trim()) {
      onAddTask(taskText.trim());
      setTaskText('');
    }
  };

  return (
    <Card className="shadow-md border-2 border-dashed border-primary/50 bg-primary/10">
      <CardContent className="p-4">
        <form onSubmit={handleSubmit} className="flex items-center gap-3">
          <Input
            type="text"
            value={taskText}
            onChange={e => setTaskText(e.target.value)}
            placeholder="What's your goal today?"
            className="flex-grow text-base bg-card/80 focus:bg-card placeholder:text-muted-foreground/80"
            aria-label="New task input"
          />
          <Button type="submit" size="lg" aria-label="Add new task">
            <Plus className="h-5 w-5 mr-2" />
            Add Task
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
