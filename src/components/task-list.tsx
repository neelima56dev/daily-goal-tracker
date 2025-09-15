'use client';

import type { Task } from '@/lib/types';
import TaskItem from './task-item';
import { AnimatePresence, motion } from 'framer-motion';

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onEditTask: (id: string, newText: string) => void;
}

const FramerTaskItem = ({ children }: { children: React.ReactNode }) => (
    <motion.li
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
        {children}
    </motion.li>
)

export default function TaskList({
  tasks,
  onToggleTask,
  onDeleteTask,
  onEditTask
}: TaskListProps) {
  const pendingTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);
  
  return (
    <div className="mt-8 space-y-8">
      <div>
        <h2 className="text-2xl font-headline font-semibold text-accent mb-4">
          To-Do
        </h2>
        {pendingTasks.length > 0 ? (
          <ul className="space-y-3">
             <AnimatePresence>
                {pendingTasks.map(task => (
                    <FramerTaskItem key={task.id}>
                        <TaskItem
                            task={task}
                            onToggleTask={onToggleTask}
                            onDeleteTask={onDeleteTask}
                            onEditTask={onEditTask}
                        />
                    </FramerTaskItem>
                ))}
            </AnimatePresence>
          </ul>
        ) : (
          <p className="text-muted-foreground text-center py-4">
            All done for today! ✨
          </p>
        )}
      </div>

      {completedTasks.length > 0 && (
        <div>
          <h2 className="text-2xl font-headline font-semibold text-accent mb-4">
            Completed
          </h2>
          <ul className="space-y-3">
             <AnimatePresence>
                {completedTasks.map(task => (
                     <FramerTaskItem key={task.id}>
                        <TaskItem
                            task={task}
                            onToggleTask={onToggleTask}
                            onDeleteTask={onDeleteTask}
                            onEditTask={onEditTask}
                        />
                    </FramerTaskItem>
                ))}
            </AnimatePresence>
          </ul>
        </div>
      )}
    </div>
  );
}
