
'use server';

import { suggestOutfitColorCombination } from '@/ai/flows/suggest-outfit-color-combination';
import type { ColorShade, Combo, Outfit } from '@/lib/data';

export async function getAiColorSuggestion(
  outfit: Outfit,
  combos: (Combo & { primaryColor: ColorShade; secondaryColor: ColorShade })[]
): Promise<{ success: boolean; data?: string; error?: string }> {
  try {
    const outfitDescription = `A ${outfit.name}, which is a type of ${outfit.type}.`;
    const colorPaletteDescription = combos
      .map(c => `${c.primaryColor.name} with ${c.secondaryColor.name}`)
      .join(', ');

    const result = await suggestOutfitColorCombination({
      outfitDescription,
      colorPaletteDescription,
    });
    
    return { success: true, data: result.rankedColorCombinations };
  } catch (error) {
    console.error('AI suggestion error:', error);
    return { success: false, error: 'Failed to get an AI suggestion. Please try again.' };
  }
}
