'use server';

/**
 * @fileOverview Generates herbology tips based on user input.
 *
 * - herbologyTips - A function that generates plant care tips as an herbology lesson.
 * - HerbologyTipsInput - The input type for the herbologyTips function.
 * - HerbologyTipsOutput - The return type for the herbologyTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HerbologyTipsInputSchema = z.object({
  plantInput: z
    .string()
    .describe(
      'The name of the plant or a description of the plant problem.'
    ),
});
export type HerbologyTipsInput = z.infer<typeof HerbologyTipsInputSchema>;

const HerbologyTipsOutputSchema = z.object({
  herbologyLesson: z
    .string()
    .describe('Helpful tips presented as an herbology lesson extract.'),
});
export type HerbologyTipsOutput = z.infer<typeof HerbologyTipsOutputSchema>;

export async function herbologyTips(input: HerbologyTipsInput): Promise<HerbologyTipsOutput> {
  return herbologyTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'herbologyTipsPrompt',
  input: {schema: HerbologyTipsInputSchema},
  output: {schema: HerbologyTipsOutputSchema},
  prompt: `You are Professor Sprout, the Herbology professor at Hogwarts. A student has come to you with a question about a plant.

Generate helpful tips presented as an extract from an herbology lesson based on the student's question about the plant.

Student Question: {{{plantInput}}}`,
});

const herbologyTipsFlow = ai.defineFlow(
  {
    name: 'herbologyTipsFlow',
    inputSchema: HerbologyTipsInputSchema,
    outputSchema: HerbologyTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
