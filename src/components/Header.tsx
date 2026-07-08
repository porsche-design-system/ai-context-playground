import { PWordmark } from '@porsche-design-system/components-react/ssr';

export const Header = () => {
  return (
    <header className="grid-template bg-surface py-fluid-md">
      <PWordmark href="/" aria={{ 'aria-label': 'Porsche Homepage' }} className="col-wide" />
    </header>
  );
};
