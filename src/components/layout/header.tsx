import Link from 'next/link';
import { Leaf, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="bg-card/80 border-b border-border sticky top-0 z-50 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="p-2 bg-primary rounded-md group-hover:bg-primary/90 transition-colors">
              <Leaf className="h-6 w-6 text-primary-foreground" />
            </div>
            <h1 className="text-lg sm:text-xl md:text-2xl font-headline font-bold text-foreground group-hover:text-foreground/80 transition-colors">
              Hufflepuff Herbology Handbook
            </h1>
          </Link>
          <nav className="hidden md:flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/">Home</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/about">About</Link>
            </Button>
            <Button variant="default" asChild className="font-bold">
              <Link href="/herbology-tutor">
                <Search className="mr-2 h-4 w-4" />
                Ask Professor Sprout
              </Link>
            </Button>
          </nav>
          <div className="md:hidden">
            <Button variant="default" size="icon" asChild>
              <Link href="/herbology-tutor">
                <Search className="h-5 w-5" />
                <span className="sr-only">Ask Professor Sprout</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
