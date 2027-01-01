import type { Metadata } from "next";
import { HomeView, homeMetadata } from "@/views/home";

export const metadata: Metadata = {
  ...homeMetadata("en"),
  // Proves ownership of vision.cy to the ChatGPT Business Hub.
  verification: { other: { "business-profile-verification": "jyC70dpia1ERzg1kRKLHc29vlY81jwClY5asT-mMAlA" } },
};

export default function HomePage() {
  return <HomeView locale="en" />;
}
