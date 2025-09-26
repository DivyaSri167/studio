import Image from 'next/image';
import { Gem } from 'lucide-react';
import { getAccessoriesForCombo, findImage } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface AccessorySuggestionsProps {
  comboId: string;
}

export function AccessorySuggestions({ comboId }: AccessorySuggestionsProps) {
  const accessories = getAccessoriesForCombo(comboId);

  return (
    <Card className="shadow-lg h-full">
      <CardHeader>
        <CardTitle className="text-2xl font-headline text-primary">Top 5 Accessories</CardTitle>
        <CardDescription>To complement your look.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {accessories.map((acc) => {
            if(!acc) return null;
            const image = findImage(acc.imageId);
            return (
              <li key={acc.id} className="flex items-center gap-4 p-2 rounded-md hover:bg-accent/20 transition-colors">
                {image && (
                  <Image
                    src={image.imageUrl}
                    alt={acc.name}
                    width={60}
                    height={60}
                    data-ai-hint={image.imageHint}
                    className="rounded-md object-cover shadow-sm"
                  />
                )}
                <div className="flex-grow">
                  <h4 className="font-semibold">{acc.name}</h4>
                  <p className="text-sm text-muted-foreground">{acc.category}</p>
                </div>
                <Badge variant="outline" className="flex items-center gap-1">
                  <Gem className="h-3 w-3 text-accent" />
                  Top Pick
                </Badge>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
