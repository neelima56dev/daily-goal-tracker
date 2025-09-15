'use server';

import { generateDailyMotivationalMessage } from '@/ai/flows/daily-motivational-message';
import { generateStickerReward } from '@/ai/flows/sticker-rewards';

export async function getMotivationalMessage(taskType: string, userName: string) {
  try {
    const result = await generateDailyMotivationalMessage({ taskType, userName });
    return result;
  } catch (error) {
    console.error('Error generating motivational message:', error);
    return null;
  }
}

export async function getStickerReward(taskName: string) {
  try {
    const result = await generateStickerReward({ taskName });
    return result;
  } catch (error) {
    console.error('Error generating sticker reward:', error);
    return null;
  }
}
