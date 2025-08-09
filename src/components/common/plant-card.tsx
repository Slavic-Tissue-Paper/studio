import type { Plant } from '@/lib/constants';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

interface PlantCardProps {
  plant: Plant;
}

export function PlantCard({ plant }: PlantCardProps) {
  return (
    <Card className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out transform hover:-translate-y-2 aspect-square flex flex-col">
      <div className="relative w-full h-full">
        <Image
          src={plant.image}
          alt={plant.name}
          fill
          className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
          data-ai-hint={plant.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      </div>
      <div className="absolute inset-0 flex flex-col justify-end p-4 z-10">
        <CardTitle className="text-2xl font-headline font-bold text-white drop-shadow-lg transition-transform duration-300 group-hover:-translate-y-4">
          {plant.name}
        </CardTitle>
        <div className="opacity-0 transition-all duration-300 group-hover:opacity-100 max-h-0 group-hover:max-h-full">
           <p className="text-sm text-gray-200 mt-2 line-clamp-4">{plant.description}</p>
        </div>
      </div>
    </Card>
  );
}
