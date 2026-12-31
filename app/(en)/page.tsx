import type { Metadata } from "next";
import { HomeView, homeMetadata } from "@/views/home";

export const metadata: Metadata = {
  ...homeMetadata("en"),
  // Proves ownership of vision.cy to the ChatGPT Business Hub.
  verification: { other: { "business-profile-verification": "Ot1uGbPa-thjO9g69Vwr_2HMRl0-QUmOOq2L4HprHYM" } },
};

export default function HomePage() {
  return <HomeView locale="en" />;
}
