'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, PartyPopper } from 'lucide-react';

import { getTopRatedOutfitForOccasion, type Occasion, type Outfit, type Combo } from '@/lib/data';
import { Header } from '@/components/header';
import { OccasionSelector } from '@/components/occasion-selector';
import { OutfitDisplay } from '@/components/outfit-display';
import { ColorSelector } from '@/components/color-selector';
import { AccessorySuggestions } from '@/components/accessory-suggestions';
import { NailPolishSuggestion } from '@/components/nail-polish-suggestion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const [selectedOccasion, setSelectedOccasion] = useState<Occasion | null>(null);
  const [selectedCombo, setSelectedCombo] = useState<(Combo & { primaryColor: { name: string, hex: string }, secondaryColor: { name: string, hex: string } }) | null>(null);

  const topOutfit = selectedOccasion ? getTopRatedOutfitForOccasion(selectedOccasion.id) : null;

  const handleOccasionSelect = (occasion: Occasion) => {
    setSelectedOccasion(occasion);
    setSelectedCombo(null);
  };

  const handleColorSelect = (combo: (Combo & { primaryColor: { name: string, hex: string }, secondaryColor: { name: string, hex: string } })) => {
    setSelectedCombo(combo);
  };

  const handleReset = () => {
    setSelectedOccasion(null);
    setSelectedCombo(null);
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {!selectedOccasion ? (
            <motion.div key="occasion" initial="hidden" animate="visible" exit="exit" variants={cardVariants}>
              <OccasionSelector onSelect={handleOccasionSelect} />
            </motion.div>
          ) : (
            <div className="space-y-8">
              <motion.div key="selections" initial="hidden" animate="visible" variants={cardVariants}>
                <Card className="overflow-hidden shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                      <div className="flex items-center gap-3">
                        <PartyPopper className="h-8 w-8 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Occasion</p>
                          <h2 className="text-2xl font-headline">{selectedOccasion.name}</h2>
                        </div>
                      </div>
                      {topOutfit && (
                        <>
                          <ArrowRight className="h-6 w-6 text-muted-foreground hidden md:block" />
                          <OutfitDisplay outfit={topOutfit} />
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {topOutfit && (
                <motion.div key="colors" initial="hidden" animate="visible" variants={cardVariants} transition={{ delay: 0.2 }}>
                  <ColorSelector outfit={topOutfit} onSelect={handleColorSelect} selectedCombo={selectedCombo} />
                </motion.div>
              )}

              <AnimatePresence>
                {selectedCombo && (
                  <motion.div
                    key="suggestions"
                    className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start"
                    initial="hidden"
                    animate="visible"
                    variants={cardVariants}
                    transition={{ delay: 0.4 }}
                  >
                    <div className="lg:col-span-3">
                      <AccessorySuggestions comboId={selectedCombo.id} />
                    </div>
                    <div className="lg:col-span-2">
                      <NailPolishSuggestion comboId={selectedCombo.id} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div key="reset" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
                <Separator className="my-8" />
                <div className="text-center">
                  <Button onClick={handleReset} variant="outline" size="lg">
                    Start Over
                  </Button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </main>
      <footer className="text-center py-4 text-sm text-muted-foreground">
        <p>Powered by StyleSage AI</p>
      </footer>
    </div>
  );
}
