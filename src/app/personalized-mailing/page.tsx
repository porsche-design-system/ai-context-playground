import type { Metadata } from "next";
import { PersonalizedMailing } from "../components/PersonalizedMailing";

export const metadata: Metadata = {
  title: "Personalized Mailing | Porsche",
  description:
    "Persönliches Mailing: Lieber Herr Pillai, Ihr 911 wartet auf Sie.",
};

export default function PersonalizedMailingPage() {
  return <PersonalizedMailing />;
}
