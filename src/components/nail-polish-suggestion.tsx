import Image from 'next/image';
import { PaintBrush } from 'lucide-react';
import { getNailPolishForCombo, findImage, type NailPolish } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface NailPolishSuggestionProps {
  comboId: string;
}

export function NailPolishSuggestion({ comboId }: NailPolishSuggestionProps) {
  const nailPolish = getNailPolishForCombo(comboId);

  if (!nailPolish) return null;

  const image = findImage(nailPolish.imageId);

  return (
    <Card className="shadow-lg h-full">
      <CardHeader>
        <CardTitle className="text-2xl font-headline text-primary">Nail Polish Suggestion</CardTitle>
        <CardDescription>The final touch.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center text-center">
        {image && (
          <Image
            src={image.imageUrl}
            alt={nailPolish.name}
            width={200}
            height={200}
            data-ai-hint={image.imageHint}
            className="rounded-lg object-cover shadow-lg mb-4"
          />
        )}
        <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full border" style={{ backgroundColor: nailPolish.hex }} />
            <h4 className="text-lg font-semibold">{nailPolish.name}</h4>
        </div>
      </CardContent>
    </Card>
  );
}
