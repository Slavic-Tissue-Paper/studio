import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="text-center space-y-2">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">
          About the Handbook
        </h1>
        <p className="text-lg text-muted-foreground">
          A Hufflepuff's dedication to the magical world of plants.
        </p>
      </div>
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <Leaf className="text-accent h-6 w-6" />
            Our Philosophy
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-base leading-relaxed">
          <p>
            The Hufflepuff Herbology Handbook was born from a deep-seated love for the quieter, more resilient magic of the natural world. Here, we believe that every root, leaf, and petal has a story to tell and a purpose to serve. Our mission is to provide a comprehensive, accessible, and beautifully illustrated guide to the many wondrous plants of the wizarding world.
          </p>
          <p>
            Founded on the Hufflepuff values of dedication, patience, and fair play, this handbook is a resource for students, professors, and enthusiasts alike. We approach Herbology not just as a science, but as an art form—a partnership between wizard and nature.
          </p>
          <p>
            Whether you're trying to re-pot a Mandrake without fainting, brew a Wiggenweld Potion, or simply admire the shimmering petals of a Flutterby Bush, we are here to guide your green thumbs. Thank you for joining our community of plant lovers.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
