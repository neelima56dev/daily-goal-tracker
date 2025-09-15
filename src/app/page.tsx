'use client';

import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Header from '@/components/header';
import AddTaskForm from '@/components/add-task-form';
import TaskList from '@/components/task-list';
import type { Task } from '@/lib/types';
import { getMotivationalMessage, getStickerReward } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import StickerRewardDialog from '@/components/sticker-reward-dialog';
import MotivationalMessageDialog from '@/components/motivational-message-dialog';
import { FlowerDoodle, SparkleDoodle } from '@/components/doodles';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  const [isLoadingSticker, setIsLoadingSticker] = useState(false);
  const [isLoadingMessage, setIsLoadingMessage] = useState(false);
  const [stickerReward, setStickerReward] = useState<{
    description: string;
    dataUri: string;
  } | null>(null);
  const [motivationalMessage, setMotivationalMessage] = useState<string | null>(
    null
  );
  const { toast } = useToast();

  useEffect(() => {
    setIsMounted(true);
    try {
      const storedTasks = localStorage.getItem('carrot-tasks');
      if (storedTasks) {
        setTasks(JSON.parse(storedTasks));
      }
    } catch (error) {
      console.error('Failed to load tasks from localStorage', error);
    }
  }, []);

  useEffect(() => {
    if (isMounted) {
      try {
        localStorage.setItem('carrot-tasks', JSON.stringify(tasks));
      } catch (error) {
        console.error('Failed to save tasks to localStorage', error);
      }
    }
  }, [tasks, isMounted]);

  const handleAddTask = (text: string) => {
    const newTask: Task = {
      id: uuidv4(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks(prevTasks => [newTask, ...prevTasks]);
  };

  const handleToggleTask = async (id: string) => {
    const wasJustCompleted = tasks.find(
      task => task.id === id && !task.completed
    );
    const task = tasks.find(task => task.id === id);

    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );

    if (wasJustCompleted && task) {
      setIsLoadingSticker(true);
      setStickerReward({ description: '...', dataUri: '' }); // open dialog with loading state
      try {
        const reward = await getStickerReward(task.text);
        if (reward) {
          setStickerReward(reward);
        } else {
          setStickerReward(null);
          toast({
            title: 'Could not get a sticker right now.',
            description: 'Please try again later.',
            variant: 'destructive',
          });
        }
      } catch (error) {
        console.error('Failed to get sticker reward', error);
        setStickerReward(null);
        toast({
          title: 'An error occurred.',
          description: 'Failed to generate a sticker reward.',
          variant: 'destructive',
        });
      } finally {
        setIsLoadingSticker(false);
      }

      // Check if it's the first task completed today
      const now = new Date();
      const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
      const completedTodayCount = tasks.filter(t => t.completed && new Date(t.createdAt) >= new Date(startOfToday)).length;

      if (completedTodayCount === 0) { // Becomes 1 after the current task is toggled
        setIsLoadingMessage(true);
        try {
          const result = await getMotivationalMessage('personal', 'friend');
          if (result) {
            setMotivationalMessage(result.message);
          }
        } catch (error) {
          console.error('Failed to get motivational message', error);
        } finally {
          setIsLoadingMessage(false);
        }
      }
    }
  };

  const handleDeleteTask = (id: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };
  
  const handleEditTask = (id: string, newText: string) => {
    setTasks(prevTasks => prevTasks.map(task => task.id === id ? { ...task, text: newText } : task));
  };

  if (!isMounted) {
    return null; // Or a loading spinner
  }

  return (
    <>
      <div className="relative flex min-h-screen w-full flex-col items-center bg-background p-4 sm:p-6 md:p-8 selection:bg-primary/40">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <FlowerDoodle className="absolute -top-16 -left-16 w-48 h-48 opacity-20 text-primary" />
          <SparkleDoodle className="absolute -bottom-24 -right-12 w-64 h-64 opacity-15 text-accent" />
        </div>
        <div className="z-10 w-full max-w-2xl">
          <Header />
          <main className="mt-8">
            <AddTaskForm onAddTask={handleAddTask} />
            <TaskList
              tasks={tasks}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
              onEditTask={handleEditTask}
            />
          </main>
        </div>
      </div>
      <StickerRewardDialog
        isOpen={!!stickerReward}
        onOpenChange={() => setStickerReward(null)}
        sticker={stickerReward}
        isLoading={isLoadingSticker}
      />
      <MotivationalMessageDialog
        isOpen={!!motivationalMessage}
        onOpenChange={() => setMotivationalMessage(null)}
        message={motivationalMessage}
        isLoading={isLoadingMessage}
      />
    </>
  );
}
