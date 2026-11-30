import { HospitalityLanding } from "@/components/sections/hospitality-landing";
import { homePageContent } from "@/content/home";
import { createPageMetadata } from "@/content/metadata";

export const metadata = createPageMetadata(homePageContent, { absoluteTitle: true });

export default function Home() {
  return <HospitalityLanding />;
}
