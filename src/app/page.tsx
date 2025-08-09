'use client';

import { useState, useEffect } from 'react';
import { PlantCard } from '@/components/common/plant-card';
import { MAGICAL_PLANTS, type Plant } from '@/lib/constants';
import { Skeleton } from '@/components/ui/skeleton';

const GRID_SIZE = 9;

function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export default function Home() {
  const [displayedPlants, setDisplayedPlants] = useState<Plant[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setDisplayedPlants(shuffleArray(MAGICAL_PLANTS).slice(0, GRID_SIZE));

    const interval = setInterval(() => {
      setDisplayedPlants(shuffleArray(MAGICAL_PLANTS).slice(0, GRID_SIZE));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-12">
      <div className="text-center space-y-2 animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">
          Welcome to the Handbook
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover the fascinating flora of the wizarding world. Hover over a plant to learn more.
        </p>
      </div>

      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 transition-opacity duration-500 ${isMounted ? 'opacity-100' : 'opacity-0'}`}>
        {isMounted && displayedPlants.length > 0 ? (
          displayedPlants.map((plant) => (
            <PlantCard key={plant.name} plant={plant} />
          ))
        ) : (
          Array.from({ length: GRID_SIZE }).map((_, index) => (
             <Skeleton key={index} className="rounded-lg aspect-square" />
          ))
        )}
      </div>
    </div>
  );
}
