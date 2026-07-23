"use client";

import { useState } from "react";
import {
  PButton,
  PButtonPure,
  PCarousel,
  PDrilldown,
  PDrilldownItem,
  PDrilldownLink,
  PFlag,
  type PFlagProps,
  PHeading,
  PLink,
  PLinkPure,
  PLinkTile,
  POptgroup,
  PSelect,
  PSelectOption,
  PText,
  PWordmark,
} from "@porsche-design-system/components-react/ssr";

const ASSETS = {
  hero: "/landing-page/hero.jpg",
  teaser1: "/landing-page/teaser-1.png",
  teaser2: "/landing-page/teaser-2.png",
  content1: "/landing-page/content-1.jpg",
  content2: "/landing-page/content-2.jpg",
  mastercard: "/landing-page/mastercard.svg",
  paypal: "/landing-page/paypal.svg",
  visa: "/landing-page/visa.svg",
  googlePlayIcon: "/landing-page/google-play-icon.svg",
  googlePlayText: "/landing-page/google-play-text.svg",
  appleIcon: "/landing-page/apple-icon.svg",
} as const;

type Region = {
  label: string;
  code: NonNullable<PFlagProps["name"]>;
  continent: string;
};

const REGIONS: Region[] = [
  { code: "cn", label: "China", continent: "Asia" },
  { code: "jp", label: "Japan", continent: "Asia" },
  { code: "kr", label: "South Korea", continent: "Asia" },
  { code: "at", label: "Austria", continent: "Europe" },
  { code: "fr", label: "France", continent: "Europe" },
  { code: "de", label: "Germany", continent: "Europe" },
  { code: "gb", label: "Great Britain", continent: "Europe" },
  { code: "it", label: "Italy", continent: "Europe" },
  { code: "pt", label: "Portugal", continent: "Europe" },
  { code: "es", label: "Spain", continent: "Europe" },
  { code: "ca", label: "Canada", continent: "North America" },
  { code: "us", label: "USA", continent: "North America" },
];

type RegionCode = NonNullable<Region["code"]>;

const REGION_OPTGROUPS = REGIONS.reduce(
  (acc, entry) => {
    if (!acc[entry.continent]) acc[entry.continent] = [];
    acc[entry.continent].push(entry);
    return acc;
  },
  {} as Record<string, Region[]>,
);

const FOOTER_COLUMNS = [
  {
    title: "Legal Services",
    links: [
      "Terms and Conditions",
      "Privacy Notice",
      "Imprint and Legal Notice",
      "Accessibility Statement",
      "Open Source Software Notice",
    ],
  },
  {
    title: "Porsche Design",
    links: [
      "Press",
      "Jobs and Careers",
      "Studio F. A. Porsche",
      "Data Privacy",
    ],
  },
  {
    title: "Online Services",
    links: [
      "My Orders",
      "Porsche Homepage",
      "Porsche Car Configurator",
      "Find a dealer",
    ],
  },
] as const;

const SOCIAL_LINKS = [
  { label: "Instagram", icon: "logo-instagram" as const },
  { label: "Facebook", icon: "logo-facebook" as const },
  { label: "X", icon: "logo-x" as const },
  { label: "Pinterest", icon: "logo-pinterest" as const },
  { label: "YouTube", icon: "logo-youtube" as const },
];

const LEGAL_LINKS = [
  "Legal notice",
  "Privacy notice",
  "Accessibility Statement",
  "Open Source Software Notice",
];

const CAROUSEL_SLIDES = [
  {
    src: ASSETS.teaser2,
    description: "Some description",
    label: "Some label",
  },
  {
    src: ASSETS.teaser1,
    description: "Some description",
    label: "Some label",
  },
  {
    src: ASSETS.content1,
    description: "Some description",
    label: "Some label",
  },
  {
    src: ASSETS.content2,
    description: "Some description",
    label: "Some label",
  },
];

const LEGAL_COPY = `The consumption and emission values stated were determined in accordance with the legally prescribed measurement procedures. Since September 1, 2017, certain new vehicles have been type-approved in accordance with the Worldwide Harmonized Vehicles Test Procedure (WLTP), a more realistic test procedure for measuring fuel/electricity consumption and CO₂ emissions. Since September 1, 2018, the WLTP has replaced the New European Driving Cycle (NEDC). Due to the more realistic testing conditions, the fuel/electricity consumption and CO₂ emission values measured according to the WLTP are, in many cases, higher than those measured according to the NEDC. As a result, vehicle taxation may change accordingly starting September 1, 2018. Further information on the differences between WLTP and NEDC can be found at www.porsche.com/wltp.

Currently, regardless of the applied type-approval procedure, it remains mandatory to communicate NEDC values. The additional disclosure of WLTP values may be done on a voluntary basis until their mandatory use. In the case of new vehicles type-approved according to WLTP, NEDC values are derived from WLTP values and stated during the transitional period. Where NEDC values are stated as ranges, they do not refer to a specific individual vehicle and are not part of the offer. They serve solely for comparison purposes between different vehicle types. Optional equipment and accessories (attachments, tire formats, etc.) can alter relevant vehicle parameters such as weight, rolling resistance, and aerodynamics, and can influence fuel/electricity consumption, CO₂ emissions, and performance values of a vehicle in addition to weather and traffic conditions and individual driving behavior. Further information on the official fuel/electricity consumption and official specific CO₂ emissions of new passenger cars can be found in the "Guide on fuel consumption, CO₂ emissions and electricity consumption of new passenger cars," available free of charge at all sales outlets and from DAT.

Neither the number of active users of this Porsche Connect Store nor the number of active users of the App Center available in the connected vehicle (Macan electric) upon activation of the Connect services exceeds the threshold of 45 million active users in the European Union as defined by the Digital Services Act (DSA). Important information regarding fully electric Porsche models can be found here.`;

function ContentBlock({
  imageSrc,
  imageAlt,
  imageFirst,
  linkLabel,
}: {
  imageSrc: string;
  imageAlt: string;
  imageFirst: boolean;
  linkLabel: string;
}) {
  const imageClassName = imageFirst
    ? "col-span-full md:col-start-1 md:col-end-7 md:row-start-1 w-full aspect-4/3 md:aspect-3/4 object-cover rounded-xl"
    : "col-span-full md:col-start-7 md:col-end-13 md:row-start-1 w-full aspect-4/3 md:aspect-3/4 object-cover rounded-xl";

  const textClassName = imageFirst
    ? "col-span-full md:col-start-8 md:col-end-13 md:row-start-1 flex flex-col justify-center items-start"
    : "col-span-full md:col-start-1 md:col-end-6 md:row-start-1 flex flex-col justify-center items-start";

  const image = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={imageSrc} alt={imageAlt} className={imageClassName} />
  );

  const text = (
    <div className={textClassName}>
      <PHeading size="md" tag="h2">
        Some Title
      </PHeading>
      <PText size="sm" className="mt-fluid-sm">
        Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy
        eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam
        voluptua. At vero eos et accusam et justo duo dolores et ea rebum
      </PText>
      <PText size="xs" color="contrast-medium" className="mt-fluid-sm">
        Lorem ipsum dolor sit amet, consetetur sadipscing elitr
      </PText>
      <PLink href="#" className="mt-fluid-lg">
        {linkLabel}
      </PLink>
    </div>
  );

  return (
    <div className="col-span-full grid grid-cols-subgrid gap-y-fluid-lg">
      {/* DOM order follows visual reading order */}
      {imageFirst ? (
        <>
          {image}
          {text}
        </>
      ) : (
        <>
          {text}
          {image}
        </>
      )}
    </div>
  );
}

export function LandingPage() {
  const [navOpen, setNavOpen] = useState(false);
  const [activeIdentifier, setActiveIdentifier] = useState<string | undefined>();
  const [region, setRegion] = useState<RegionCode>("de");

  const selectedRegion =
    REGIONS.find((entry) => entry.code === region) ?? REGIONS[0];

  return (
    <>
      <header className="scheme-dark relative min-h-dvh flex flex-col text-primary">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ASSETS.hero}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-canvas/40" aria-hidden="true" />

        <div className="relative z-10 flex items-center justify-between gap-static-md px-fluid-lg py-static-lg">
          <PButtonPure
            type="button"
            icon="menu-lines"
            aria={{ "aria-haspopup": "dialog" }}
            onClick={() => setNavOpen(true)}
          >
            Menu
          </PButtonPure>

          <PWordmark href="/" aria={{ "aria-label": "Porsche home" }} />

          <div className="flex items-center gap-static-md">
            <PLinkPure
              href="#wishlist"
              icon="heart"
              hideLabel
              aria={{ "aria-label": "Wishlist" }}
            >
              Wishlist
            </PLinkPure>
            <PLinkPure
              href="#bag"
              icon="shopping-bag"
              hideLabel
              aria={{ "aria-label": "Shopping bag" }}
            >
              Shopping bag
            </PLinkPure>
            <PLinkPure
              href="#account"
              icon="user"
              hideLabel
              aria={{ "aria-label": "Account" }}
            >
              Account
            </PLinkPure>
          </div>
        </div>

        <div className="relative z-10 mt-auto flex items-end justify-between gap-static-md px-fluid-lg pb-fluid-lg">
          <div>
            <PText size="md">Pattern</PText>
            <PHeading size="4xl" tag="h1">
              Landing Page
            </PHeading>
          </div>
          <PButton
            type="button"
            variant="secondary"
            icon="pause"
            compact
            hideLabel
            aria={{ "aria-label": "Pause background media" }}
          >
            Pause background media
          </PButton>
        </div>
      </header>

      <PDrilldown
        open={navOpen}
        activeIdentifier={activeIdentifier}
        onDismiss={() => {
          setNavOpen(false);
          setActiveIdentifier(undefined);
        }}
        onUpdate={(e) => setActiveIdentifier(e.detail.activeIdentifier)}
        aria={{ "aria-label": "Main navigation" }}
      >
        <PDrilldownItem identifier="models" label="Models">
          <PDrilldownLink href="#718">718</PDrilldownLink>
          <PDrilldownLink href="#911">911</PDrilldownLink>
          <PDrilldownLink href="#taycan">Taycan</PDrilldownLink>
        </PDrilldownItem>
        <PDrilldownItem identifier="services" label="Services">
          <PDrilldownLink href="#service">Service & Maintenance</PDrilldownLink>
          <PDrilldownLink href="#warranty">Warranty</PDrilldownLink>
        </PDrilldownItem>
        <PDrilldownLink href="#shop">Shop</PDrilldownLink>
      </PDrilldown>

      <main className="grid-template gap-y-fluid-xl pb-fluid-2xl">
        <section
          className="scheme-dark col-full grid grid-cols-subgrid gap-y-fluid-md bg-canvas py-fluid-xl"
          aria-label="Teasers"
        >
          <div className="col-basic grid grid-cols-subgrid gap-fluid-md">
            <PLinkTile
              className="col-span-full sm:col-span-one-half"
              href="#tickets"
              description="Teaser Headline"
              label="Tickets 2026"
              aspectRatio="1/1"
              weight="semi-bold"
              size="medium"
              gradient
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ASSETS.teaser1} alt="" />
            </PLinkTile>
            <PLinkTile
              className="col-span-full sm:col-span-one-half"
              href="#results"
              description="Teaser Headline"
              label="Results"
              aspectRatio="1/1"
              weight="semi-bold"
              size="medium"
              gradient
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ASSETS.teaser2} alt="" />
            </PLinkTile>
          </div>
        </section>

        <section
          className="col-full grid grid-cols-subgrid py-fluid-xl bg-canvas"
          id="carousel"
          aria-label="Carousel"
        >
          <PCarousel
            className="col-span-full"
            heading="Carousel"
            headingSize="x-large"
            width="extended"
            pagination
            alignHeader="center"
            slidesPerPage={1}
            aria={{ "aria-label": "Featured content carousel" }}
            skipLinkTarget="#content-blocks"
          >
            {CAROUSEL_SLIDES.map((slide, index) => (
              <PLinkTile
                key={`${slide.src}-${index}`}
                href={`#slide-${index + 1}`}
                description={slide.description}
                label={slide.label}
                aspectRatio="16/9"
                weight="semi-bold"
                size="medium"
                gradient
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={slide.src} alt="" />
              </PLinkTile>
            ))}
          </PCarousel>
        </section>

        <section
          id="content-blocks"
          className="col-basic grid grid-cols-subgrid gap-y-fluid-xl"
          aria-label="Content"
        >
          <ContentBlock
            imageSrc={ASSETS.content1}
            imageAlt="Driver view of a Porsche steering wheel and dashboard"
            imageFirst
            linkLabel="Some Label"
          />
          <ContentBlock
            imageSrc={ASSETS.content2}
            imageAlt="Porsche chronograph watch on a wrist"
            imageFirst={false}
            linkLabel="Some label"
          />
        </section>
      </main>

      <footer className="grid-template py-fluid-xl bg-surface">
        <div className="col-extended grid xs:grid-cols-2 md:grid-cols-3 gap-fluid-md">
          <PSelect
            name="region"
            label="Change your delivery country"
            value={region}
            onChange={(e) => {
              const value = e.detail.value;
              if (typeof value === "string") {
                setRegion(value as RegionCode);
              }
            }}
          >
            <span
              slot="selected"
              className="h-full flex items-center gap-fluid-sm grow"
            >
              <PFlag name={selectedRegion.code} />
              <p className="prose-text-sm truncate m-0">
                {selectedRegion.label}
              </p>
            </span>
            {Object.entries(REGION_OPTGROUPS).map(([continent, options]) => (
              <POptgroup key={continent} label={continent}>
                {options.map((entry) => (
                  <PSelectOption key={entry.code} value={entry.code}>
                    <div className="w-full flex items-center gap-fluid-sm">
                      <PFlag name={entry.code} />
                      <p className="prose-text-sm m-0">{entry.label}</p>
                    </div>
                  </PSelectOption>
                ))}
              </POptgroup>
            ))}
          </PSelect>
        </div>

        <nav
          aria-label="Footer"
          className="col-extended grid xs:grid-cols-2 md:grid-cols-3 gap-x-fluid-md gap-y-fluid-lg mt-fluid-sm mb-fluid-lg"
        >
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title} className="flex flex-col gap-fluid-sm">
              <PHeading tag="h3" size="2xs" color="contrast-medium">
                {column.title}
              </PHeading>
              <ul className="grid gap-fluid-sm list-none p-0 m-0">
                {column.links.map((label) => (
                  <li key={label}>
                    <PLinkPure href="#" icon="none">
                      {label}
                    </PLinkPure>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="col-extended flex flex-wrap items-center gap-fluid-md mb-fluid-lg">
          <div className="flex gap-fluid-md">
            {SOCIAL_LINKS.map((social) => (
              <PLinkPure
                key={social.label}
                href={`#${social.label.toLowerCase()}`}
                icon={social.icon}
                hideLabel
                aria={{ "aria-label": social.label }}
              >
                {social.label}
              </PLinkPure>
            ))}
          </div>

          <div className="flex gap-fluid-xs" aria-label="Payment methods">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ASSETS.mastercard} alt="Mastercard" width={88} height={54} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ASSETS.paypal} alt="PayPal" width={88} height={54} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ASSETS.visa} alt="Visa" width={88} height={54} />
          </div>

          <div className="flex gap-static-md">
            <a
              href="https://play.google.com/store"
              className="inline-flex items-center gap-static-xs bg-primary text-canvas rounded-sm px-static-sm h-10 w-[120px]"
              aria-label="Get it on Google Play"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ASSETS.googlePlayIcon}
                alt=""
                width={21}
                height={24}
                className="shrink-0"
              />
              <span className="flex flex-col leading-none">
                <span className="text-[10px] uppercase">Get it on</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ASSETS.googlePlayText}
                  alt="Google Play"
                  width={74}
                  height={15}
                />
              </span>
            </a>
            <a
              href="https://www.apple.com/app-store/"
              className="inline-flex items-center gap-static-xs bg-primary text-canvas rounded-sm px-static-sm h-10 w-[120px]"
              aria-label="Download on the App Store"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ASSETS.appleIcon}
                alt=""
                width={20}
                height={24}
                className="shrink-0"
              />
              <span className="flex flex-col leading-none text-canvas">
                <span className="text-[9px]">Download on the</span>
                <span className="text-[18px] tracking-tight">App Store</span>
              </span>
            </a>
          </div>
        </div>

        <div className="col-extended flex flex-col items-center gap-fluid-md text-center">
          <PText size="2xs" color="contrast-medium" align="start">
            {LEGAL_COPY}
          </PText>

          <PWordmark aria={{ "aria-label": "Porsche" }} />

          <PText size="2xs" color="contrast-medium">
            © 2026 Porsche Sales and Marketplace, Inc.
          </PText>

          <nav
            aria-label="Legal"
            className="flex flex-wrap justify-center gap-static-md"
          >
            {LEGAL_LINKS.map((label) => (
              <PLinkPure key={label} href="#" icon="none" underline>
                {label}
              </PLinkPure>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
