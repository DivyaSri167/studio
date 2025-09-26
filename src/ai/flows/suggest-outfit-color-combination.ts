'use server';
/**
 * @fileOverview Suggests and ranks color combinations for a given outfit, considering trending fashion data.
 *
 * - suggestOutfitColorCombination - A function that suggests outfit color combinations based on fashion trends.
 * - SuggestOutfitColorCombinationInput - The input type for the suggestOutfitColorCombination function.
 * - SuggestOutfitColorCombinationOutput - The return type for the suggestOutfitColorCombination function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestOutfitColorCombinationInputSchema = z.object({
  outfitDescription: z
    .string()
    .describe('Description of the outfit for which to suggest color combinations.'),
  colorPaletteDescription: z
    .string()
    .describe('Description of the available color palette'),
});
export type SuggestOutfitColorCombinationInput =
  z.infer<typeof SuggestOutfitColorCombinationInputSchema>;

const SuggestOutfitColorCombinationOutputSchema = z.object({
  rankedColorCombinations: z
    .string()
    .describe(
      'A ranked list of color combinations suitable for the outfit, considering current fashion trends.'
    ),
});
export type SuggestOutfitColorCombinationOutput =
  z.infer<typeof SuggestOutfitColorCombinationOutputSchema>;

export async function suggestOutfitColorCombination(
  input: SuggestOutfitColorCombinationInput
): Promise<SuggestOutfitColorCombinationOutput> {
  return suggestOutfitColorCombinationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestOutfitColorCombinationPrompt',
  input: {schema: SuggestOutfitColorCombinationInputSchema},
  output: {schema: SuggestOutfitColorCombinationOutputSchema},
  prompt: `You are a personal fashion stylist with an acute sense of trending fashion.

  Based on the description of the outfit and available color palette, you will rank the color combinations to suggest the user a stylish look.
  Outfit Description: {{{outfitDescription}}}
  Color Palette Description: {{{colorPaletteDescription}}}

  Return the ranked list of color combinations.`,
});

const suggestOutfitColorCombinationFlow = ai.defineFlow(
  {
    name: 'suggestOutfitColorCombinationFlow',
    inputSchema: SuggestOutfitColorCombinationInputSchema,
    outputSchema: SuggestOutfitColorCombinationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
