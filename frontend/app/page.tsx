import type { Metadata } from "next";
import { LandingPage } from "@/features/landing/LandingPage";

export const metadata: Metadata = {
  title: "Aesterial Impact Protocol — Verifiable funding agreements on Stellar",
  description:
    "Aesterial models grant-style funding as on-chain agreements on Stellar Soroban. Explore the early-stage Stellar Testnet dashboard.",
};

export default function Home() {
  return <LandingPage />;
}
