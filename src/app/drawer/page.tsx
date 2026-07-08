'use client';

import { useState } from 'react';
import { PButton, PFlyout, PHeading, PText } from '@porsche-design-system/components-react/ssr';

export default function DrawerPage() {
  const [open, setOpen] = useState(false);

  return (
    <main className="p-fluid-md">
      <PHeading tag="h1" size="large" className="mb-static-md">
        Drawer Example
      </PHeading>
      <PButton type="button" aria={{ 'aria-haspopup': 'dialog' }} onClick={() => setOpen(true)}>
        Open Drawer
      </PButton>

      <PFlyout
        open={open}
        onDismiss={() => setOpen(false)}
        aria={{ 'aria-label': 'Drawer with image and text' }}
      >
        <PHeading slot="header" tag="h2" size="large">
          Porsche
        </PHeading>

        {/* Full-width image, stretched to the flyout's padding edges */}
        <div className="-mt-(--ref-p-flyout-pt) -mx-(--ref-p-flyout-px) h-[300px]">
          <img
            className="w-full h-full object-cover"
            src="https://cdn.ui.porsche.com/porsche-design-system/picture/lights.jpg"
            alt="A Porsche with dramatic lighting"
          />
        </div>

        <PText className="mt-fluid-md">
          Discover the new era of performance. This drawer demonstrates a full-width image
          stretched to the edges of the flyout, followed by descriptive text below it.
        </PText>
        <PText className="mt-static-sm">
          The image uses the read-only PDS CSS custom properties{' '}
          <code>--ref-p-flyout-pt</code> and <code>--ref-p-flyout-px</code> to break out of
          the default flyout padding and span the full width.
        </PText>
      </PFlyout>
    </main>
  );
}

