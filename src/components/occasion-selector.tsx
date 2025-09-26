'use client';

import Image from 'next/image';
import { getOccasions, findImage, type Occasion } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';

interface OccasionSelectorProps {
  onSelect: (occasion: Occasion) => void;
}

export function OccasionSelector({ onSelect }: OccasionSelectorProps) {
  const occasions = getOccasions();

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="text-3xl font-headline text-center text-primary">
          Start by Choosing an Occasion
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {occasions.map((occasion, index) => {
            const image = findImage(occasion.imageId);
            return (
              <motion.div
                key={occasion.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <button
                  onClick={() => onSelect(occasion)}
                  className="w-full text-left group focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg"
                >
                  <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                    <div className="relative aspect-w-4 aspect-h-3">
                      {image && (
                        <Image
                          src={image.imageUrl}
                          alt={occasion.name}
                          width={600}
                          height={400}
                          data-ai-hint={image.imageHint}
                          className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                        />
                      )}
                       <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                     <p className="font-semibold text-white absolute bottom-2 left-3 text-base">{occasion.name}</p>
                  </Card>
                </button>
              </motion.div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
