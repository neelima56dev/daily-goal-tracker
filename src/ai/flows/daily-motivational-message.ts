// src/ai/flows/daily-motivational-message.ts
'use server';

/**
 * @fileOverview Generates a daily motivational message tailored to the user's completed task.
 *
 * - generateDailyMotivationalMessage - A function that generates a personalized motivational message.
 * - DailyMotivationalMessageInput - The input type for the generateDailyMotivationalMessage function.
 * - DailyMotivationalMessageOutput - The return type for the generateDailyMotivationalMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DailyMotivationalMessageInputSchema = z.object({
  taskType: z
    .string()
    .describe(
      'The type of task completed by the user (e.g., "work", "exercise", "personal", "learning").'
    ),
  userName: z.string().describe('The name of the user.'),
});
export type DailyMotivationalMessageInput = z.infer<
  typeof DailyMotivationalMessageInputSchema
>;

const DailyMotivationalMessageOutputSchema = z.object({
  message: z
    .string()
    .describe(
      'A personalized motivational message tailored to the task type.'
    ),
});
export type DailyMotivationalMessageOutput = z.infer<
  typeof DailyMotivationalMessageOutputSchema
>;

export async function generateDailyMotivationalMessage(
  input: DailyMotivationalMessageInput
): Promise<DailyMotivationalMessageOutput> {
  return dailyMotivationalMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dailyMotivationalMessagePrompt',
  input: {schema: DailyMotivationalMessageInputSchema},
  output: {schema: DailyMotivationalMessageOutputSchema},
  prompt: `You are a motivational AI assistant that provides personalized messages to users based on the type of task they completed.

  The message should be encouraging, and tailored to the task type provided.
  The user's name is {{{userName}}}.

  Task Type: {{{taskType}}}

  Generate a short motivational message for the user.`, // Added prompt instruction
});

const dailyMotivationalMessageFlow = ai.defineFlow(
  {
    name: 'dailyMotivationalMessageFlow',
    inputSchema: DailyMotivationalMessageInputSchema,
    outputSchema: DailyMotivationalMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
