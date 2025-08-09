import type { Plant } from '@/lib/constants';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface PlantCardProps {
  plant: Plant;
}

export function PlantCard({ plant }: PlantCardProps) {
  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col justify-center items-center text-center p-4 aspect-square">
      <CardHeader>
        <CardTitle className="font-headline text-primary">{plant.name}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{plant.description}</p>
      </CardContent>
    </Card>
  );
}
