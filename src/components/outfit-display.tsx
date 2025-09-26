import Image from 'next/image';
import { Star, Shirt } from 'lucide-react';
import { findImage, type Outfit } from '@/lib/data';
import { Badge } from '@/components/ui/badge';

interface OutfitDisplayProps {
  outfit: Outfit;
}

export function OutfitDisplay({ outfit }: OutfitDisplayProps) {
  const image = findImage(outfit.imageId);

  return (
    <div className="flex items-center gap-4">
      {image && (
        <Image
          src={image.imageUrl}
          alt={outfit.name}
          width={80}
          height={120}
          data-ai-hint={image.imageHint}
          className="rounded-md object-cover w-20 h-30 shadow-md"
        />
      )}
      <div>
        <div className="flex items-center gap-2">
           <Shirt className="h-5 w-5 text-muted-foreground" />
           <p className="text-sm text-muted-foreground">Top Rated Outfit</p>
        </div>
        <h3 className="text-xl font-headline font-semibold">{outfit.name}</h3>
        <div className="flex items-center gap-3 mt-1">
          <Badge variant="secondary">{outfit.type}</Badge>
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="font-semibold text-sm text-foreground">{outfit.base_rating.toFixed(1)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
