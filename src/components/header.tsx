import { Logo } from './logo';

export function Header() {
  return (
    <header className="py-6">
      <div className="container mx-auto flex items-center gap-3">
        <Logo className="h-10 w-10 text-primary" />
        <h1 className="text-3xl font-bold text-primary-foreground dark:text-slate-200 font-headline tracking-tight">
          SHUDDH AIR
        </h1>
      </div>
    </header>
  );
}
