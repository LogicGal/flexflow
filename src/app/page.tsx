import { Button } from '@/components/ui/button';
import { Leaf } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 sm:p-8">
      <div className="flex flex-col items-center justify-center text-center max-w-2xl">
        <div className="mb-6">
          <Leaf className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-headline font-bold tracking-tight text-foreground mb-4">
          Welcome to <span className="text-primary">FlexFlow</span>
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground mb-8">
          Your daily companion for guided exercises and stretches. Start your journey to a healthier, more flexible you. Just a few minutes a day can make a world of difference.
        </p>
        <div className="flex gap-4">
          <Button asChild size="lg" className="font-bold">
            <Link href="/workout">Start Workout</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
