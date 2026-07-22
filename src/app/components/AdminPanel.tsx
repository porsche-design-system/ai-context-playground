"use client";

import { useEffect, useState } from "react";
import {
  PAccordion,
  PButton,
  PButtonPure,
  PCanvas,
  PDivider,
  PHeading,
  PLinkPure,
  PSelect,
  PSelectOption,
  PTable,
  PTableBody,
  PTableCell,
  PTableHead,
  PTableHeadCell,
  PTableHeadRow,
  PTableRow,
  PTabsBar,
  PTag,
  PText,
} from "@porsche-design-system/components-react/ssr";

const MODEL_IMAGE =
  "https://porsche-design-system.github.io/dummyasset/718.png";

const MODELS = [
  {
    name: "718 Cayman",
    interest: "New Car",
    vin: "1FM5K7F84FGB16304",
    purchaseDate: "08.08.2021",
    status: "Active" as const,
  },
  {
    name: "718 Cayman",
    interest: "Used Car",
    vin: "1FM5K7F84FGB16304",
    purchaseDate: "08.08.2021",
    status: "Draft" as const,
  },
];

const STATUS_VARIANT = {
  Active: "success",
  Draft: "secondary",
  Paused: "warning",
} as const;

const FAVOURITES = [
  "New Relic",
  "Bise",
  "AWS",
  "GRBX Integration Manager",
  "Cloud Documentation",
];

const MOST_SUGGESTED = [
  "Grafana",
  "New Relic",
  "BISE Scanners",
  "Integration Manager",
  "Prisma Cloud",
];

const QUICK_LINKS = [
  "Tools & Services",
  "Quick Guide",
  "Integration Manager",
  "Confluence",
  "News",
];

const LEGAL_LINKS = [
  "Privacy Policy",
  "Legal Notice",
  "License",
  "Accessibility Statement",
];

type AccordionId =
  | "nav-1a"
  | "nav-1b"
  | "nav-1c"
  | "nav-2a"
  | "nav-2b"
  | "nav-3a"
  | "nav-3b"
  | "nav-3c"
  | "nav-3d"
  | "nav-3e";

const INITIAL_ACCORDIONS: Record<AccordionId, boolean> = {
  "nav-1a": true,
  "nav-1b": false,
  "nav-1c": false,
  "nav-2a": false,
  "nav-2b": false,
  "nav-3a": false,
  "nav-3b": false,
  "nav-3c": false,
  "nav-3d": false,
  "nav-3e": false,
};

function NavAccordion({
  id,
  open,
  onToggle,
  children,
}: {
  id: AccordionId;
  open: boolean;
  onToggle: (id: AccordionId, open: boolean) => void;
  children?: React.ReactNode;
}) {
  return (
    <PAccordion
      compact
      alignMarker="end"
      background="none"
      open={open}
      onUpdate={(e) => onToggle(id, e.detail.open)}
    >
      <PHeading slot="summary" tag="h3" size="sm" weight="semibold">
        Some category
      </PHeading>
      {children}
    </PAccordion>
  );
}

function NavAnchor({ children }: { children: string }) {
  return (
    <PButtonPure
      type="button"
      alignLabel="start"
      icon="none"
      stretch
      className="w-full"
    >
      {children}
    </PButtonPure>
  );
}

function LinkColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div className="flex flex-col gap-static-md">
      <PHeading size="md" tag="h2">
        {title}
      </PHeading>
      <nav aria-label={title} className="flex flex-col gap-static-sm">
        {links.map((label) => (
          <PLinkPure key={label} href="#" icon="arrow-right" alignLabel="end">
            {label}
          </PLinkPure>
        ))}
      </nav>
    </div>
  );
}

export function AdminPanel() {
  const [sidebarStartOpen, setSidebarStartOpen] = useState(false);
  const [sidebarEndOpen, setSidebarEndOpen] = useState(false);
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [accordions, setAccordions] = useState(INITIAL_ACCORDIONS);
  const [colorScheme, setColorScheme] = useState("scheme-light-dark");

  useEffect(() => {
    const media = window.matchMedia("(min-width: 760px)");
    const syncStart = () => setSidebarStartOpen(media.matches);

    // Match the Figma desktop frame: both sidebars open at ≥760px on first load.
    setSidebarStartOpen(media.matches);
    setSidebarEndOpen(media.matches);

    media.addEventListener("change", syncStart);
    return () => media.removeEventListener("change", syncStart);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("scheme-light", "scheme-dark", "scheme-light-dark");
    root.classList.add(colorScheme);
  }, [colorScheme]);

  const toggleAccordion = (id: AccordionId, open: boolean) => {
    setAccordions((prev) => ({ ...prev, [id]: open }));
  };

  return (
    <PCanvas
      sidebarStartOpen={sidebarStartOpen}
      sidebarEndOpen={sidebarEndOpen}
      onSidebarStartUpdate={(e) => setSidebarStartOpen(e.detail.open)}
      onSidebarEndDismiss={() => setSidebarEndOpen(false)}
    >
      <span slot="title">Admin Panel</span>

      <PButton
        slot="header-end"
        type="button"
        variant="secondary"
        icon="search"
        compact
        hideLabel
        aria={{ "aria-label": "Open search" }}
      >
        Open search
      </PButton>
      <PButton
        slot="header-end"
        type="button"
        variant="secondary"
        icon="user"
        compact
        hideLabel
        aria={{ "aria-label": "Open account sidebar" }}
        onClick={() => setSidebarEndOpen(true)}
      >
        Open account sidebar
      </PButton>

      <div className="flex flex-col gap-fluid-md">
        <div className="flex flex-wrap items-center gap-static-md">
          <PHeading size="xl" tag="h1">
            Porsche Models
          </PHeading>
          <PButton type="button" variant="primary" icon="plus" compact>
            Add model
          </PButton>
        </div>

        <PTabsBar
          size="small"
          background="surface"
          activeTabIndex={activeTabIndex}
          aria={{ "aria-label": "Model views" }}
          onUpdate={(e) => setActiveTabIndex(e.detail.activeTabIndex)}
        >
          <button type="button">Overview</button>
          <button type="button">Drafts</button>
        </PTabsBar>

        <div>
          <PButton type="button" variant="secondary" icon="filter" compact>
            Filter
          </PButton>
        </div>

        <PTable caption="Porsche Models">
          <PTableHead>
            <PTableHeadRow>
              <PTableHeadCell>Model</PTableHeadCell>
              <PTableHeadCell>Interest</PTableHeadCell>
              <PTableHeadCell>Vin</PTableHeadCell>
              <PTableHeadCell>Purchase Date</PTableHeadCell>
              <PTableHeadCell>Status</PTableHeadCell>
            </PTableHeadRow>
          </PTableHead>
          <PTableBody>
            {MODELS.map((model, index) => (
              <PTableRow key={`${model.vin}-${index}`}>
                <PTableCell>
                  <div className="flex items-center gap-static-sm">
                    {/* PDS table pattern uses a plain img for model thumbnails */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={MODEL_IMAGE}
                      width={80}
                      height={45}
                      alt=""
                      className="object-contain max-w-none"
                    />
                    <PText>{model.name}</PText>
                  </div>
                </PTableCell>
                <PTableCell>{model.interest}</PTableCell>
                <PTableCell>
                  <PLinkPure href={`#vin-${model.vin}`} underline icon="none">
                    {model.vin}
                  </PLinkPure>
                </PTableCell>
                <PTableCell>{model.purchaseDate}</PTableCell>
                <PTableCell>
                  <PTag
                    compact
                    variant={STATUS_VARIANT[model.status]}
                  >
                    {model.status}
                  </PTag>
                </PTableCell>
              </PTableRow>
            ))}
          </PTableBody>
        </PTable>

        <div className="grid grid-cols-1 gap-fluid-lg mt-fluid-md md:grid-cols-3">
          <LinkColumn title="Your Favourites" links={FAVOURITES} />
          <LinkColumn title="Most Suggested" links={MOST_SUGGESTED} />
          <LinkColumn title="Quick Links" links={QUICK_LINKS} />
        </div>
      </div>

      <div slot="sidebar-start" className="flex flex-col gap-fluid-md h-full">
        <nav aria-label="Main" className="flex flex-col gap-fluid-md grow">
          <div className="flex flex-col gap-static-xs">
            <PText size="2xs" color="contrast-medium">
              Some heading
            </PText>
            <NavAccordion
              id="nav-1a"
              open={accordions["nav-1a"]}
              onToggle={toggleAccordion}
            >
              <NavAnchor>Some Anchor</NavAnchor>
              <NavAnchor>Some Anchor</NavAnchor>
              <NavAnchor>Some Anchor</NavAnchor>
            </NavAccordion>
            <NavAccordion
              id="nav-1b"
              open={accordions["nav-1b"]}
              onToggle={toggleAccordion}
            />
            <NavAccordion
              id="nav-1c"
              open={accordions["nav-1c"]}
              onToggle={toggleAccordion}
            />
          </div>

          <div className="flex flex-col gap-static-xs">
            <PText size="2xs" color="contrast-medium">
              Some heading
            </PText>
            <NavAccordion
              id="nav-2a"
              open={accordions["nav-2a"]}
              onToggle={toggleAccordion}
            />
            <NavAccordion
              id="nav-2b"
              open={accordions["nav-2b"]}
              onToggle={toggleAccordion}
            />
          </div>

          <div className="flex flex-col gap-static-xs">
            <PText size="2xs" color="contrast-medium">
              Some heading
            </PText>
            <NavAccordion
              id="nav-3a"
              open={accordions["nav-3a"]}
              onToggle={toggleAccordion}
            />
            <NavAccordion
              id="nav-3b"
              open={accordions["nav-3b"]}
              onToggle={toggleAccordion}
            />
            <NavAccordion
              id="nav-3c"
              open={accordions["nav-3c"]}
              onToggle={toggleAccordion}
            />
            <NavAccordion
              id="nav-3d"
              open={accordions["nav-3d"]}
              onToggle={toggleAccordion}
            />
            <NavAccordion
              id="nav-3e"
              open={accordions["nav-3e"]}
              onToggle={toggleAccordion}
            />
          </div>
        </nav>

        <div className="flex flex-col gap-static-md mt-auto">
          <PDivider color="contrast-low" />
          <PText size="2xs" color="contrast-medium">
            © 2026 Dr. Ing. h.c. F. Porsche AG.
          </PText>
          <nav
            aria-label="Legal"
            className="flex flex-col gap-static-xs text-contrast-medium prose-text-2xs"
          >
            {LEGAL_LINKS.map((label) => (
              <PLinkPure
                key={label}
                href={`#${label.toLowerCase().replace(/\s+/g, "-")}`}
                icon="none"
                size="inherit"
                color="inherit"
                underline
              >
                {label}
              </PLinkPure>
            ))}
          </nav>
        </div>
      </div>

      <div slot="sidebar-end" className="flex flex-col gap-fluid-md">
        <div className="flex items-center gap-static-md">
          <div
            className="flex items-center justify-center size-16 rounded-full bg-surface prose-heading-lg"
            aria-hidden="true"
          >
            FP
          </div>
          <div>
            <PText weight="semibold">Ferdinand Porsche</PText>
            <PText color="contrast-medium">Admin</PText>
          </div>
        </div>

        <PDivider color="contrast-low" />

        <nav aria-label="Account" className="flex flex-col gap-static-xs">
          <PLinkPure href="#account" icon="user" alignLabel="end">
            Account
          </PLinkPure>
          <PLinkPure href="#settings" icon="configurate" alignLabel="end">
            Settings
          </PLinkPure>
          <PLinkPure href="#analytics" icon="chart" alignLabel="end">
            Analytics
          </PLinkPure>
          <PLinkPure href="#help" icon="information" alignLabel="end">
            Help
          </PLinkPure>
        </nav>

        <PDivider color="contrast-low" />

        <PSelect
          name="color-scheme"
          label="Color Scheme"
          value={colorScheme}
          compact
          onChange={(e) => {
            const value = e.detail.value;
            if (typeof value === "string") {
              setColorScheme(value);
            }
          }}
        >
          <PSelectOption value="scheme-light">Light</PSelectOption>
          <PSelectOption value="scheme-dark">Dark</PSelectOption>
          <PSelectOption value="scheme-light-dark">Light Dark</PSelectOption>
        </PSelect>

        <PDivider color="contrast-low" />

        <PButton type="button" variant="primary" className="w-full">
          Logout
        </PButton>
      </div>
    </PCanvas>
  );
}
