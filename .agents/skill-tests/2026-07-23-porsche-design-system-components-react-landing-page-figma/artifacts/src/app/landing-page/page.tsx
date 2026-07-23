import type { Metadata } from "next";
import { LandingPage } from "../components/LandingPage";

export const metadata: Metadata = {
  title: "Landing Page | Porsche",
  description: "Porsche Design System landing page pattern.",
};

export default function LandingPageRoute() {
  return <LandingPage />;
}
