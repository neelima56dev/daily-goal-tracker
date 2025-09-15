'use client';

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
} from '@/components/ui/alert-dialog';
import { Loader2 } from 'lucide-react';

interface MotivationalMessageDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  message: string | null;
  isLoading: boolean;
}

const RabbitIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-10 w-10 text-primary-foreground fill-current"
  >
    <path d="M15.5 14h-.5c-.28 0-.5.22-.5.5v.5h1v-.5c0-.28-.22-.5-.5-.5zM8.5 14h-.5c-.28 0-.5.22-.5.5v.5h1v-.5c0-.28-.22-.5-.5-.5z" fill="currentColor" />
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 2.05c0-.5.34-.92.8-.98.53-.07 1.04.14 1.35.59C13.5 4.1 14.25 5 15.5 5c1.13 0 2.12-.64 2.6-1.58.33-.65 1.2-.84 1.85-.52.65.33.84 1.2.52 1.85C19.79 6.2 19 7.88 19 9.5c0 .02 0 .04-.01.06-.03.28-.22.5-.49.56-.28.06-.55-.08-.7-.33-.2-.32-.47-.59-.79-.79-.56-.35-1.2-.5-1.91-.5s-1.35.15-1.91.5c-.32.2-.59.47-.79.79-.15.25-.42.39-.7.33-.27-.06-.46-.28-.49-.56C6 9.54 6 9.52 6 9.5c0-1.62.79-3.3 1.48-4.75.32-.65 1.2-1.52 1.85-.52.65.32.84 1.2.52 1.85C9.38 4.36 8.39 5 7.25 5c-1.25 0-2-.9-2.35-1.52-.31-.62.1-1.36.72-1.57.62-.22 1.29.07 1.57.69C7.45 3.1 7.82 4 8.5 4c.34 0 .66-.13.9-.35.1-.09.2-.18.29-.28C10.15 2.65 10.53 2.18 11 2.05zm4.5 12c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5-1.5-.67-1.5-1.5.67-1.5 1.5-1.5zm-6.5 1.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5-.67-1.5-1.5-1.5-1.5.67-1.5 1.5z" fill="currentColor" />
  </svg>
);


export default function MotivationalMessageDialog({
  isOpen,
  onOpenChange,
  message,
  isLoading,
}: MotivationalMessageDialogProps) {
  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader className="items-center text-center">
            <div className='p-3 bg-primary rounded-full mb-2'>
                <RabbitIcon />
            </div>
          <AlertDialogTitle className="font-headline text-2xl text-accent">
            A little boost for you!
          </AlertDialogTitle>
          <AlertDialogDescription className="text-foreground/80 text-base min-h-[60px] flex items-center justify-center">
            {isLoading ? (
              <Loader2 className="h-8 w-8 animate-spin text-accent" />
            ) : (
              message
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction onClick={() => onOpenChange(false)}>
            Got it!
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
