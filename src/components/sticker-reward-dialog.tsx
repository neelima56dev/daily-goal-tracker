'use client';

import Image from 'next/image';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Skeleton } from '@/components/ui/skeleton';

interface StickerRewardDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  sticker: { description: string; dataUri: string } | null;
  isLoading: boolean;
}

export default function StickerRewardDialog({
  isOpen,
  onOpenChange,
  sticker,
  isLoading,
}: StickerRewardDialogProps) {
  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent className="text-center">
        <AlertDialogHeader>
          <AlertDialogTitle className="font-headline text-2xl text-accent">
            You earned a sticker!
          </AlertDialogTitle>
          <div className="flex justify-center py-4">
            {isLoading || !sticker?.dataUri ? (
              <Skeleton className="h-40 w-40 rounded-full" />
            ) : (
              <Image
                src={sticker.dataUri}
                alt={sticker.description}
                width={160}
                height={160}
                className="rounded-full object-cover animate-in fade-in zoom-in-50 duration-500"
              />
            )}
          </div>
          <AlertDialogDescription className="text-base text-foreground/80 min-h-[24px]">
            {isLoading ? (
                <Skeleton className="h-4 w-3/4 mx-auto" />
            ) : (
                sticker?.description
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction onClick={() => onOpenChange(false)}>
            Yay!
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
