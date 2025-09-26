'use client';

import { useState, useTransition } from 'react';
import { Sparkles, Loader2, Palette } from 'lucide-react';
import { motion } from 'framer-motion';

import { getAiColorSuggestion } from '@/app/actions';
import { getColorCombosForOutfit, type Outfit, type Combo } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

interface ColorSelectorProps {
  outfit: Outfit;
  selectedCombo: (Combo & { primaryColor: { name: string, hex: string }, secondaryColor: { name: string, hex: string } }) | null;
  onSelect: (combo: (Combo & { primaryColor: { name: string, hex: string }, secondaryColor: { name: string, hex: string } })) => void;
}

export function ColorSelector({ outfit, onSelect, selectedCombo }: ColorSelectorProps) {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const colorCombos = getColorCombosForOutfit(outfit.id);
  const displayedCombos = showAll ? colorCombos : colorCombos.slice(0, 10);

  const handleAiSuggest = () => {
    startTransition(async () => {
      setAiSuggestion(null);
      const result = await getAiColorSuggestion(outfit, colorCombos);
      if (result.success) {
        setAiSuggestion(result.data!);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      }
    });
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <CardTitle className="text-3xl font-headline text-primary">Choose a Color Combination</CardTitle>
            <CardDescription>Select a color pairing or get an AI-powered suggestion.</CardDescription>
          </div>
          <Button onClick={handleAiSuggest} disabled={isPending}>
            {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            Get AI Suggestion
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {aiSuggestion && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <Alert className="bg-primary/5 border-primary/20">
              <Sparkles className="h-4 w-4 text-primary" />
              <AlertTitle className="font-headline text-primary">AI Recommendation</AlertTitle>
              <AlertDescription className="prose prose-sm text-foreground">
                <p>{aiSuggestion}</p>
              </AlertDescription>
            </Alert>
          </motion.div>
        )}

        <h3 className="text-lg font-headline mb-4 flex items-center gap-2"><Palette className="w-5 h-5 text-accent"/>Available Palettes</h3>
        <ScrollArea>
          <div className="flex space-x-4 pb-4">
            {displayedCombos.map((combo) => (
              <button
                key={combo.id}
                onClick={() => onSelect(combo)}
                className={cn(
                  "flex-shrink-0 p-2 border-2 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                  selectedCombo?.id === combo.id ? 'border-primary shadow-md' : 'border-transparent hover:border-primary/50'
                )}
                style={{width: '150px'}}
              >
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div
                    className="h-10 w-10 rounded-full border"
                    style={{ backgroundColor: combo.primaryColor.hex }}
                    title={combo.primaryColor.name}
                  />
                  <div
                    className="h-10 w-10 rounded-full border"
                    style={{ backgroundColor: combo.secondaryColor.hex }}
                    title={combo.secondaryColor.name}
                  />
                </div>
                <p className="text-xs text-center truncate">{combo.primaryColor.name}</p>
                <p className="text-xs text-center text-muted-foreground truncate">& {combo.secondaryColor.name}</p>
              </button>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
        {!showAll && colorCombos.length > 10 && (
          <div className="text-center mt-4">
            <Button variant="ghost" onClick={() => setShowAll(true)}>Show all {colorCombos.length} combinations</Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
