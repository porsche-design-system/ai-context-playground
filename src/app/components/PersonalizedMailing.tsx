"use client";

import { useState } from "react";
import {
  PAccordion,
  PButton,
  PButtonPure,
  PCarousel,
  PFlag,
  type PFlagProps,
  PHeading,
  PLinkPure,
  PModelSignature,
  POptgroup,
  PSelect,
  PSelectOption,
  PTag,
  PTabsBar,
  PText,
  PWordmark,
} from "@porsche-design-system/components-react/ssr";

const ASSETS = {
  hero: "/personalized-mailing/hero.png",
  highlight1a: "/personalized-mailing/highlight-1a.jpg",
  highlight1b: "/personalized-mailing/highlight-1b.jpg",
  highlight2a: "/personalized-mailing/highlight-2a.jpg",
  highlight2b: "/personalized-mailing/highlight-2b.jpg",
  highlight3a: "/personalized-mailing/highlight-3a.jpg",
  highlight3b: "/personalized-mailing/highlight-3b.jpg",
  highlight3c: "/personalized-mailing/highlight-3c.jpg",
  option1: "/personalized-mailing/option-1.jpg",
  option2: "/personalized-mailing/option-2.jpg",
  option3: "/personalized-mailing/option-3.jpg",
  optionsWordmark: "/personalized-mailing/options-wordmark.svg",
  beautyBg: "/personalized-mailing/beauty-bg.jpg",
  beauty1: "/personalized-mailing/beauty-1.jpg",
  beauty2: "/personalized-mailing/beauty-2.jpg",
  beauty3: "/personalized-mailing/beauty-3.jpg",
  beauty4: "/personalized-mailing/beauty-4.jpg",
  beauty5: "/personalized-mailing/beauty-5.jpg",
  beauty6: "/personalized-mailing/beauty-6.jpg",
  historyBg: "/personalized-mailing/history-bg.jpg",
  history1: "/personalized-mailing/history-1.jpg",
  history2: "/personalized-mailing/history-2.jpg",
  history3: "/personalized-mailing/history-3.jpg",
  history4: "/personalized-mailing/history-4.jpg",
  history5: "/personalized-mailing/history-5.jpg",
  history6: "/personalized-mailing/history-6.jpg",
  history7: "/personalized-mailing/history-7.jpg",
  history8: "/personalized-mailing/history-8.jpg",
  history9: "/personalized-mailing/history-9.jpg",
  advisor: "/personalized-mailing/advisor.png",
  signature: "/personalized-mailing/signature.svg",
  beyond: "/personalized-mailing/beyond.jpg",
  mastercard: "/personalized-mailing/mastercard.svg",
  paypal: "/personalized-mailing/paypal.svg",
  visa: "/personalized-mailing/visa.svg",
  playstore: "/personalized-mailing/playstore.svg",
  googlePlayText: "/personalized-mailing/google-play-text.svg",
  apple: "/personalized-mailing/apple.svg",
} as const;

const HERO_VIEWS = [
  {
    src: ASSETS.hero,
    label: "Außenansicht",
    alt: "Porsche 911 in dunkler Umgebung, Seitenansicht",
  },
  {
    src: ASSETS.beauty1,
    label: "Heckansicht",
    alt: "Porsche 911 Heckansicht auf der Straße",
  },
  {
    src: ASSETS.beauty3,
    label: "Detail",
    alt: "Porsche 911 Detailaufnahme bei Nacht",
  },
  {
    src: ASSETS.option2,
    label: "Interieur",
    alt: "Porsche 911 Interieur Detail",
  },
] as const;

const HIGHLIGHTS = [
  {
    images: [ASSETS.highlight1a, ASSETS.highlight1b],
    tag: "Sehr gefragt" as const,
    category: "Interieur-Material",
    value: "Club-Leder-Interieur",
    alt: "Nahaufnahme des Club-Leder-Interieurs",
  },
  {
    images: [ASSETS.highlight2a, ASSETS.highlight2b],
    tag: null,
    category: "Interieur-Material",
    value: "Club-Leder-Interieur",
    alt: "Nahaufnahme der Räder",
  },
  {
    images: [ASSETS.highlight3a, ASSETS.highlight3b, ASSETS.highlight3c],
    tag: "Sehr gefragt" as const,
    category: "Interieur-Material",
    value: "Club-Leder-Interieur",
    alt: "Nahaufnahme der Lederausstattung",
  },
] as const;

const OPTION_SLIDES = [
  {
    src: ASSETS.option1,
    title: "Burmester© High-End-Surround-Sound-System",
    description: "Erleben Sie Klang auf höchstem Niveau.",
    cta: true,
    alt: "Burmester Lautsprecher im Türpanel",
  },
  {
    src: ASSETS.option2,
    title: "Interieur-Ambiente",
    description: "Feinste Materialien für Ihr persönliches Fahrerlebnis.",
    cta: false,
    alt: "Porsche Interieur Ambiente",
  },
  {
    src: ASSETS.option3,
    title: "Sport Chrono Paket",
    description: "Präzision, die Sie spüren – auf jeder Fahrt.",
    cta: false,
    alt: "Sport Chrono Detail",
  },
] as const;

const BEAUTY_SLIDES = [
  { src: ASSETS.beauty1, wallpaper: false, alt: "Porsche 911 Heckansicht von oben" },
  { src: ASSETS.beauty2, wallpaper: false, alt: "Porsche 911 Seitenansicht bei Dämmerung" },
  { src: ASSETS.beauty3, wallpaper: true, alt: "Porsche 911 bei Nacht" },
  { src: ASSETS.beauty4, wallpaper: true, alt: "Porsche 911 Frontansicht" },
  { src: ASSETS.beauty5, wallpaper: false, alt: "Porsche 911 in Bewegung" },
  { src: ASSETS.beauty6, wallpaper: false, alt: "Porsche 911 Detailansicht" },
] as const;

const HISTORY_IMAGES = [
  { src: ASSETS.history3, className: "left-[15%] top-[4%] w-[23%] aspect-video", alt: "Historischer Porsche 911, silber" },
  { src: ASSETS.history8, className: "left-[79%] top-[-1%] w-[29%] aspect-video", alt: "Historischer Porsche 911, orange" },
  { src: ASSETS.history6, className: "left-[49%] top-[10%] w-[28%] aspect-video", alt: "Historischer Porsche 911, rot" },
  { src: ASSETS.history4, className: "left-[7%] top-[15%] w-[12%] aspect-video", alt: "Historischer Porsche 911, dunkel" },
  { src: ASSETS.history2, className: "left-[-2%] top-[24%] w-[35%] aspect-video", alt: "Historischer Porsche 911, grau" },
  { src: ASSETS.history7, className: "left-[74%] top-[25%] w-[21%] aspect-video", alt: "Historischer Porsche 911, blau" },
  { src: ASSETS.history9, className: "left-[47%] top-[32%] w-[19%] aspect-video", alt: "Historischer Porsche 911, gelb" },
  { src: ASSETS.history1, className: "left-[14%] top-[38%] w-[19%] aspect-video", alt: "Historischer Porsche 911, weiß" },
  { src: ASSETS.history5, className: "left-[73%] top-[37%] w-[23%] aspect-video", alt: "Historischer Porsche 911, hellblau" },
] as const;

const BEYOND_ITEMS = [
  {
    id: "app",
    title: "MyPorsche App",
    body: "Steuern Sie Fahrzeugfunktionen remote, prüfen Sie den Status und bleiben Sie mit Ihrem Porsche verbunden – jederzeit und überall.",
  },
  {
    id: "experience",
    title: "Porsche Experience",
    body: "Entdecken Sie exklusive Fahrerlebnisse, Events und Trainings, die Ihre Leidenschaft für Porsche weiter vertiefen.",
  },
  {
    id: "community",
    title: "Community",
    body: "Tauschen Sie sich mit anderen Porsche Fahrern aus und werden Sie Teil einer weltweiten Community.",
  },
  {
    id: "events",
    title: "Events",
    body: "Erleben Sie spannende Veranstaltungen – von Premieren bis zu Trackdays – und treffen Sie Gleichgesinnte.",
  },
] as const;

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
    links: ["Press", "Jobs and Careers", "Studio F. A. Porsche", "Data Privacy"],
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

const LEGAL_COPY = `The consumption and emission values stated were determined in accordance with the legally prescribed measurement procedures. Since September 1, 2017, certain new vehicles have been type-approved in accordance with the Worldwide Harmonized Vehicles Test Procedure (WLTP), a more realistic test procedure for measuring fuel/electricity consumption and CO₂ emissions. Since September 1, 2018, the WLTP has replaced the New European Driving Cycle (NEDC). Due to the more realistic testing conditions, the fuel/electricity consumption and CO₂ emission values measured according to the WLTP are, in many cases, higher than those measured according to the NEDC. As a result, vehicle taxation may change accordingly starting September 1, 2018. Further information on the differences between WLTP and NEDC can be found at www.porsche.com/wltp.

Currently, regardless of the applied type-approval procedure, it remains mandatory to communicate NEDC values. The additional disclosure of WLTP values may be done on a voluntary basis until their mandatory use. In the case of new vehicles type-approved according to WLTP, NEDC values are derived from WLTP values and stated during the transitional period. Where NEDC values are stated as ranges, they do not refer to a specific individual vehicle and are not part of the offer. They serve solely for comparison purposes between different vehicle types. Optional equipment and accessories (attachments, tire formats, etc.) can alter relevant vehicle parameters such as weight, rolling resistance, and aerodynamics, and can influence fuel/electricity consumption, CO₂ emissions, and performance values of a vehicle in addition to weather and traffic conditions and individual driving behavior. Further information on the official fuel/electricity consumption and official specific CO₂ emissions of new passenger cars can be found in the "Guide on fuel consumption, CO₂ emissions and electricity consumption of new passenger cars," available free of charge at all sales outlets and from DAT.

Neither the number of active users of this Porsche Connect Store nor the number of active users of the App Center available in the connected vehicle (Macan electric) upon activation of the Connect services exceeds the threshold of 45 million active users in the European Union as defined by the Digital Services Act (DSA). Important information regarding fully electric Porsche models can be found here.`;

export function PersonalizedMailing() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [openBeyond, setOpenBeyond] = useState("app");
  const [region, setRegion] = useState<RegionCode>("de");

  const selectedRegion =
    REGIONS.find((entry) => entry.code === region) ?? REGIONS[0];
  const activeHero = HERO_VIEWS[heroIndex];

  return (
    <div className="scheme-dark min-h-dvh text-primary bg-[#1f0e20]">
      <header className="flex h-[100px] items-center justify-center px-fluid-lg">
        <PWordmark href="/" aria={{ "aria-label": "Porsche Startseite" }} />
      </header>

      <main>
        {/* Hero */}
        <section
          className="flex flex-col items-center gap-[50px] px-[clamp(1.5rem,8vw,9.375rem)] pt-fluid-md pb-[100px]"
          aria-labelledby="hero-heading"
        >
          <PHeading
            id="hero-heading"
            tag="h1"
            size="lg"
            align="center"
            className="max-w-[590px]"
          >
            Lieber Herr Pillai,
            <br />
            Ihr 911 wartet auf Sie.
          </PHeading>

          <div className="flex flex-col items-center w-full max-w-[1156px]">
            <div className="relative flex flex-col items-center w-full mb-[-56px]">
              <PModelSignature
                model="911"
                color="primary"
                size="inherit"
                className="w-full max-w-[900px] opacity-50"
                aria-hidden="true"
              />
              <div
                id="hero-panel"
                role="tabpanel"
                tabIndex={0}
                aria-labelledby={`hero-tab-${heroIndex}`}
                className="relative w-full aspect-[1156/650] -mt-[8%]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeHero.src}
                  alt={activeHero.alt}
                  className="absolute inset-0 size-full object-contain"
                />
              </div>
            </div>

            <div className="relative z-10 flex items-center gap-fluid-md rounded-xl p-static-xs">
              <PTabsBar
                size="small"
                background="frosted"
                activeTabIndex={heroIndex}
                aria={{ "aria-label": "Fahrzeugansichten" }}
                onUpdate={(e) => setHeroIndex(e.detail.activeTabIndex ?? 0)}
              >
                {HERO_VIEWS.map((view, index) => (
                  <button
                    key={view.label}
                    type="button"
                    id={`hero-tab-${index}`}
                    aria-controls="hero-panel"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={view.src}
                      alt=""
                      className="size-10 object-cover rounded-sm"
                    />
                    <span className="sr-only">{view.label}</span>
                  </button>
                ))}
              </PTabsBar>
              <div className="flex gap-static-md">
                <PButtonPure
                  type="button"
                  icon="arrow-left"
                  hideLabel
                  color="primary"
                  onClick={() =>
                    setHeroIndex(
                      (prev) =>
                        (prev - 1 + HERO_VIEWS.length) % HERO_VIEWS.length,
                    )
                  }
                >
                  Vorherige Ansicht
                </PButtonPure>
                <PButtonPure
                  type="button"
                  icon="arrow-right"
                  hideLabel
                  color="primary"
                  onClick={() =>
                    setHeroIndex((prev) => (prev + 1) % HERO_VIEWS.length)
                  }
                >
                  Nächste Ansicht
                </PButtonPure>
              </div>
            </div>
          </div>
        </section>

        {/* Personal message */}
        <section
          className="flex flex-col items-center px-fluid-lg pb-fluid-2xl"
          aria-labelledby="message-heading"
        >
          <div className="flex flex-col items-center gap-fluid-md max-w-[638px] text-center">
            <PHeading id="message-heading" tag="h2" size="lg" align="center" className="sr-only">
              Persönliche Nachricht
            </PHeading>
            <PText size="lg" align="center">
              Es war mir eine Freude, gemeinsam mit Ihnen Ihren 911 zu
              konfigurieren. Mein Ziel: ein Porsche, der Ihre Leidenschaft und
              Persönlichkeit widerspiegelt. Denn es geht nicht um einen Porsche
              – es geht um Ihren Porsche.
            </PText>
            <div className="flex flex-col items-center gap-static-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ASSETS.signature}
                alt=""
                width={165}
                height={100}
                className="h-[100px] w-auto"
              />
              <div className="text-center">
                <PText size="md" weight="semi-bold">
                  Scott Lee
                </PText>
                <PText size="xs">
                  Verkaufsberater, Porsche Zentrum Adelaide
                </PText>
              </div>
            </div>
          </div>
        </section>

        {/* Configuration highlights */}
        <section
          className="py-[clamp(4rem,12vw,12.5rem)] px-fluid-lg"
          aria-labelledby="highlights-heading"
        >
          <PHeading
            id="highlights-heading"
            tag="h2"
            size="md"
            className="sr-only"
          >
            Highlights Ihrer Konfiguration
          </PHeading>
          <div className="mx-auto grid max-w-[1532px] gap-fluid-md md:grid-cols-3">
            {HIGHLIGHTS.map((card) => (
              <article
                key={card.alt}
                className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-xl p-fluid-md aspect-square"
              >
                <div className="absolute inset-0" aria-hidden="true">
                  {card.images.map((src) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={src}
                      src={src}
                      alt=""
                      className="absolute inset-0 size-full object-cover"
                    />
                  ))}
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={card.images.at(-1)} alt={card.alt} className="sr-only" />
                {card.tag ? (
                  <PTag variant="secondary" className="relative z-10 self-start">
                    {card.tag}
                  </PTag>
                ) : (
                  <span className="relative z-10" aria-hidden="true" />
                )}
                <div className="relative z-10">
                  <PText size="xs" color="contrast-medium">
                    {card.category}
                  </PText>
                  <PText size="sm">{card.value}</PText>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Options */}
        <section
          id="options"
          className="bg-surface py-[clamp(4rem,12vw,12.5rem)]"
          aria-labelledby="options-heading"
        >
          <div className="mx-auto flex max-w-[1550px] flex-col gap-fluid-md px-fluid-lg mb-fluid-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ASSETS.optionsWordmark}
              alt=""
              className="w-full max-w-[1550px] h-auto"
              aria-hidden="true"
            />
            <PHeading id="options-heading" tag="h2" size="md" className="sr-only">
              Options
            </PHeading>
            <PText size="md" color="contrast-high" className="max-w-[364px]">
              Viele Kunden haben mit uns ihren Traum-Porsche konfiguriert. Diese
              Optionen haben sie begeistert – und wir sind sicher, dass das bei
              Ihnen nicht anders sein wird.
            </PText>
          </div>

          <PCarousel
            width="extended"
            pagination
            slidesPerPage={1}
            skipLinkTarget="#beauty"
            aria={{ "aria-label": "Beliebte Ausstattungsoptionen" }}
            className="[--p-carousel-px:clamp(1.5rem,6vw,6rem)]"
          >
            {OPTION_SLIDES.map((slide) => (
              <div
                key={slide.title}
                className="relative flex h-[min(611px,70vw)] flex-col justify-end gap-static-md overflow-hidden rounded-xl p-fluid-md"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="absolute inset-0 size-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-b from-transparent from-[56%] to-black"
                  aria-hidden="true"
                />
                <div className="relative z-10 max-w-[280px]">
                  <PText size="md">{slide.title}</PText>
                  <PText size="sm">{slide.description}</PText>
                </div>
                {slide.cta ? (
                  <PButtonPure
                    type="button"
                    alignLabel="end"
                    color="contrast-medium"
                    icon="arrow-right"
                    size="2xl"
                    className="relative z-10 self-start"
                  >
                    Zur Konfiguration hinzufügen
                  </PButtonPure>
                ) : null}
              </div>
            ))}
          </PCarousel>
        </section>

        {/* Beauty */}
        <section
          id="beauty"
          className="relative overflow-hidden bg-canvas py-[clamp(5rem,14vw,14.375rem)]"
          aria-labelledby="beauty-heading"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ASSETS.beautyBg}
            alt=""
            className="pointer-events-none absolute left-1/2 top-1/2 h-[120%] w-[170%] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover opacity-20 blur-[117px]"
            aria-hidden="true"
          />
          <div className="relative mb-[-4rem] flex justify-center overflow-hidden">
            <p
              className="select-none text-center text-[clamp(4rem,18vw,20.625rem)] leading-none tracking-[6px] uppercase text-[rgba(107,107,112,0.23)] blur-[10.5px]"
              aria-hidden="true"
            >
              Beauty
            </p>
          </div>
          <PHeading id="beauty-heading" tag="h2" size="md" className="sr-only">
            Beauty
          </PHeading>

          <PCarousel
            width="extended"
            pagination
            slidesPerPage={1}
            skipLinkTarget="#history"
            aria={{ "aria-label": "Beauty-Aufnahmen des Fahrzeugs" }}
            className="relative [--p-carousel-px:clamp(1.5rem,8vw,13rem)]"
          >
            {BEAUTY_SLIDES.map((slide) => (
              <div
                key={slide.src}
                className="relative flex h-[min(560px,65vw)] flex-col justify-end overflow-hidden rounded-xl p-static-lg"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="absolute inset-0 size-full object-cover"
                />
                {slide.wallpaper ? (
                  <PTag
                    variant="secondary"
                    className="relative z-10 self-start"
                  >
                    Download Wallpaper
                  </PTag>
                ) : null}
              </div>
            ))}
          </PCarousel>
        </section>

        {/* History + CTA */}
        <section
          id="history"
          className="relative overflow-hidden bg-[#010205]"
          aria-labelledby="history-heading"
          style={{
            backgroundImage:
              "linear-gradient(184deg, rgba(31, 14, 32, 0) 59%, rgb(31, 14, 32) 98%), linear-gradient(90deg, rgb(1, 2, 5), rgb(1, 2, 5))",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ASSETS.historyBg}
            alt=""
            className="pointer-events-none absolute left-[-25%] top-[42%] h-[50%] w-[150%] max-w-none object-cover opacity-30 blur-[117px]"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-[1728px] px-fluid-lg pt-[clamp(4rem,10vw,13rem)] pb-[clamp(4rem,8vw,8rem)]">
            <PHeading id="history-heading" tag="h2" size="md" className="sr-only">
              Die Geschichte, die niemals stillsteht.
            </PHeading>
            <p
              className="mx-auto mb-fluid-xl max-w-[900px] text-center text-[clamp(2rem,6vw,5.5rem)] leading-tight tracking-[0.08em] uppercase text-contrast-lower"
              aria-hidden="true"
            >
              Die Geschichte, die niemals stillsteht.
            </p>

            <div
              className="relative mx-auto mb-fluid-2xl hidden aspect-[16/10] w-full max-w-[1400px] md:block"
              aria-label="Collage historischer 911 Modelle"
            >
              {HISTORY_IMAGES.map((image) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  className={`absolute rounded-xl object-cover ${image.className}`}
                />
              ))}
            </div>

            <div
              className="mb-fluid-xl grid grid-cols-2 gap-static-md md:hidden"
              aria-label="Historische 911 Modelle"
            >
              {HISTORY_IMAGES.slice(0, 6).map((image) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  className="aspect-video w-full rounded-xl object-cover"
                />
              ))}
            </div>

            <div className="relative mx-auto mb-fluid-xl max-w-[1153px] overflow-hidden rounded-xl aspect-[1153/646]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ASSETS.historyBg}
                alt="Porsche 911 Heckpartie bei Nacht mit leuchtenden Rücklichtern"
                className="absolute inset-0 size-full object-cover"
              />
            </div>

            <div className="mx-auto flex max-w-[402px] flex-col items-center gap-fluid-md text-center">
              <PText size="lg" align="center">
                Und jetzt liegt es an Ihnen, das Erbe des 911 weiterzutragen.
              </PText>
              <div className="flex flex-wrap items-start justify-center gap-static-xs">
                <PButton type="button" variant="primary">
                  Angebot anfragen
                </PButton>
                <PButton type="button" variant="secondary">
                  Kontakt aufnehmen
                </PButton>
              </div>
            </div>

            <div className="mx-auto mt-fluid-lg flex max-w-[248px] flex-col items-center gap-static-md text-center">
              <div className="size-[120px] overflow-hidden rounded-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ASSETS.advisor}
                  alt="Scott Lee"
                  className="size-full object-cover scale-[1.7] origin-[35%_40%]"
                />
              </div>
              <div>
                <PText size="md" weight="semi-bold">
                  Scott Lee
                </PText>
                <PText size="xs">
                  Verkaufsberater, Porsche Zentrum Adelaide
                </PText>
              </div>
            </div>
          </div>
        </section>

        {/* Beyond */}
        <section
          id="beyond"
          className="relative overflow-hidden bg-surface py-[clamp(5rem,14vw,14.375rem)]"
          aria-labelledby="beyond-heading"
        >
          <div className="mb-fluid-md flex justify-center overflow-hidden">
            <p
              className="select-none text-center text-[clamp(4rem,18vw,20.625rem)] leading-none tracking-[6px] uppercase text-[rgba(107,107,112,0.23)] blur-[10.5px]"
              aria-hidden="true"
            >
              Beyond
            </p>
          </div>
          <PHeading id="beyond-heading" tag="h2" size="md" className="sr-only">
            Beyond
          </PHeading>

          <div className="mx-auto grid max-w-[1536px] items-stretch gap-fluid-md px-fluid-lg lg:grid-cols-[409px_1fr]">
            <div className="flex flex-col gap-static-md">
              {BEYOND_ITEMS.map((item) => {
                const isOpen = openBeyond === item.id;
                return (
                  <PAccordion
                    key={item.id}
                    alignMarker="end"
                    background="frosted"
                    open={isOpen}
                    onUpdate={(e) =>
                      setOpenBeyond(e.detail.open ? item.id : "")
                    }
                  >
                    <span slot="summary">
                      <PHeading size="md" tag="h3">
                        {item.title}
                      </PHeading>
                    </span>
                    <PText size="sm" color="contrast-high">
                      {item.body}
                    </PText>
                  </PAccordion>
                );
              })}
            </div>

            <div className="relative min-h-[420px] overflow-hidden rounded-xl p-fluid-md">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(228, 225, 149, 0) 0%, rgb(105, 126, 157) 100%), linear-gradient(90deg, rgba(107, 107, 112, 0.23), rgba(107, 107, 112, 0.23))",
                }}
                aria-hidden="true"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ASSETS.beyond}
                alt="MyPorsche App auf zwei Smartphones"
                className="absolute inset-0 size-full object-cover opacity-90"
              />
              <div className="relative z-10 flex justify-end">
                <PButton
                  type="button"
                  variant="secondary"
                  icon="arrow-up-right"
                  hideLabel
                  aria={{ "aria-label": "MyPorsche App öffnen" }}
                >
                  MyPorsche App öffnen
                </PButton>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="grid-template gap-y-fluid-lg py-fluid-xl">
        <div className="col-extended">
          <PSelect
            name="region"
            label="Lieferland ändern"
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
              className="flex h-full grow items-center gap-fluid-sm"
            >
              <PFlag name={selectedRegion.code} />
              <span className="prose-text-sm m-0 truncate">
                {selectedRegion.label}
              </span>
            </span>
            {Object.entries(REGION_OPTGROUPS).map(([continent, options]) => (
              <POptgroup key={continent} label={continent}>
                {options.map((entry) => (
                  <PSelectOption key={entry.code} value={entry.code}>
                    <div className="flex w-full items-center gap-fluid-sm">
                      <PFlag name={entry.code} />
                      <span className="prose-text-sm m-0">{entry.label}</span>
                    </div>
                  </PSelectOption>
                ))}
              </POptgroup>
            ))}
          </PSelect>
        </div>

        <nav
          aria-label="Footer"
          className="col-extended grid gap-x-fluid-md gap-y-fluid-lg xs:grid-cols-2 md:grid-cols-3"
        >
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title} className="flex flex-col gap-fluid-sm">
              <PHeading tag="h3" size="2xs">
                {column.title}
              </PHeading>
              <ul className="m-0 grid list-none gap-fluid-sm p-0">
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

        <div className="col-extended flex flex-wrap items-center gap-fluid-md">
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

          <div className="flex gap-fluid-xs" aria-label="Zahlungsmethoden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ASSETS.mastercard}
              alt="Mastercard"
              width={88}
              height={54}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ASSETS.paypal} alt="PayPal" width={88} height={54} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ASSETS.visa} alt="Visa" width={88} height={54} />
          </div>

          <div className="flex gap-static-md">
            <a
              href="https://play.google.com/store"
              className="inline-flex h-10 w-[120px] items-center gap-static-xs rounded-sm bg-primary px-static-sm text-canvas"
              aria-label="Jetzt bei Google Play"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ASSETS.playstore}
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
              className="inline-flex h-10 w-[120px] items-center gap-static-xs rounded-sm bg-primary px-static-sm text-canvas"
              aria-label="Im App Store laden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ASSETS.apple}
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
            aria-label="Rechtliches"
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
    </div>
  );
}
