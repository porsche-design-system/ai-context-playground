import { PWordmark } from "@porsche-design-system/components-react/ssr";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-fluid-md bg-canvas p-fluid-md text-center">
      <PWordmark aria={{ 'aria-label': 'Porsche' }} />
      <h1 className="prose-heading-lg text-primary">Welcome to PDS AI Context Playground</h1>
      <p className="prose-text-sm text-contrast-medium">Minimal testing setup with PDS and Tailwind.</p>
    </main>
  );
}
