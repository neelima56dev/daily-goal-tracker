'use server';
/**
 * @fileOverview A sticker reward AI agent.
 *
 * - generateStickerReward - A function that generates a sticker reward.
 * - GenerateStickerRewardInput - The input type for the generateStickerReward function.
 * - GenerateStickerRewardOutput - The return type for the generateStickerReward function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStickerRewardInputSchema = z.object({
  taskName: z.string().describe('The name of the task that was completed.'),
});
export type GenerateStickerRewardInput = z.infer<typeof GenerateStickerRewardInputSchema>;

const GenerateStickerRewardOutputSchema = z.object({
  stickerDescription: z.string().describe('A description of the sticker reward, either a rabbit or a fruit, that is relevant to the completed task.'),
  stickerDataUri: z.string().describe('A photo of the sticker as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'),
});
export type GenerateStickerRewardOutput = z.infer<typeof GenerateStickerRewardOutputSchema>;

export async function generateStickerReward(input: GenerateStickerRewardInput): Promise<GenerateStickerRewardOutput> {
  return generateStickerRewardFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStickerRewardPrompt',
  input: {schema: GenerateStickerRewardInputSchema},
  output: {schema: GenerateStickerRewardOutputSchema},
  prompt: `You are a reward system that generates a sticker reward (either a rabbit or a fruit) that is relevant to the completed task.

Task Name: {{{taskName}}}

Generate a short description of the sticker and return a data URI.

Consider the theme of cute and aesthetic daily goal tracker app using Firebase as the backend. The theme should include adorable rabbit stickers, fruit stickers (like strawberries, peaches, bananas, etc.), and pastel color tones – especially pinkish and brownish shades for the UI. The interface should be soft and minimalistic, with rounded corners, hand-drawn doodles, and whimsical fonts.

Return the sticker description and the sticker data URI in the output schema.
`,
});

const generateStickerRewardFlow = ai.defineFlow(
  {
    name: 'generateStickerRewardFlow',
    inputSchema: GenerateStickerRewardInputSchema,
    outputSchema: GenerateStickerRewardOutputSchema,
  },
  async input => {
    const {stickerDescription} = (await prompt(input)).output!;

    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: stickerDescription,
    });

    return {
      stickerDescription: stickerDescription,
      stickerDataUri: media.url,
    };
  }
);
