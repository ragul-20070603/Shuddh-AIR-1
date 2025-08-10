import { Wind } from 'lucide-react';

export function Header() {
  return (
    <header className="py-6">
      <div className="container mx-auto flex items-center gap-3">
        <Wind className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold text-primary-foreground font-headline tracking-tight">
          Breathe Easy
        </h1>
      </div>
    </header>
  );
}
