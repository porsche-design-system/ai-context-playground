import { PWordmark } from "@porsche-design-system/components-react/ssr";

export default function Home() {
  return (
    <main className="grid justify-items-center gap-fluid-md m-static-lg p-fluid-lg bg-surface rounded-lg">
      <PWordmark />
      <h1 className="prose-heading-4xl">
        Welcome to PDS AI Context Playground
      </h1>
      <p>
        This is a starting template with the Porsche Design System integrated.
      </p>
    </main>
  );
}
