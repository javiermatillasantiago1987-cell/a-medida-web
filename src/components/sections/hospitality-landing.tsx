import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { CtaSection } from "@/components/sections/cta-section";
import { ClientLogoSection } from "@/components/sections/client-logo-section";
import { DiagnosticSection } from "@/components/sections/diagnostic-section";
import { EvidenceSection } from "@/components/sections/evidence-section";
import { OperatingRhythmSection } from "@/components/sections/operating-rhythm-section";
import { PageHero } from "@/components/sections/page-hero";
import { SectorCards } from "@/components/sections/sector-cards";
import { ServiceCards } from "@/components/sections/service-cards";
import { homepageClientSection } from "@/content/clients";
import { homePageContent } from "@/content/home";
import { hospitalityNavigationItems } from "@/content/navigation";
import { sectorsSection } from "@/content/sectors";
import { servicesSection } from "@/content/services";
import { retailTeaser, specializations } from "@/content/specializations";

export function HospitalityLanding() {
  return (
    <>
      <PageHero {...homePageContent.hero} primaryCta={{ label: "Hablar de mi negocio", href: specializations.hosteleria.contactPath }} />
      <div className="border-b bg-card">
        <nav aria-label="Explorar hostelería" className="mx-auto flex max-w-6xl flex-wrap gap-x-7 gap-y-3 px-4 py-5 text-sm font-semibold text-primary sm:px-6">
          {hospitalityNavigationItems.filter((item) => item.href !== "/").map((item) => (
            <Link key={item.href} href={item.href}>{item.label} <ArrowUpRight className="inline h-3 w-3" aria-hidden="true" /></Link>
          ))}
        </nav>
      </div>
      <DiagnosticSection content={homePageContent.sections.diagnostic} />
      <EvidenceSection content={homePageContent.sections.operationalEvidence} />
      <ServiceCards {...servicesSection} />
      <OperatingRhythmSection content={homePageContent.sections.methodPreview} />
      <SectorCards {...sectorsSection} />
      <ClientLogoSection content={homepageClientSection} variant="home" />
      <section className="border-y bg-section py-12 sm:py-16" aria-labelledby="otra-especializacion">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{retailTeaser.eyebrow}</p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight sm:text-3xl" id="otra-especializacion">{retailTeaser.title}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">{retailTeaser.description}</p>
          </div>
          <Link className="inline-flex w-fit items-center gap-2 border-b border-primary pb-2 text-sm font-semibold text-primary transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary" href={retailTeaser.cta.href}>
            {retailTeaser.cta.label} <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>
      {homePageContent.cta ? <CtaSection content={{ ...homePageContent.cta, primaryCta: { label: "Contactar sobre hostelería", href: specializations.hosteleria.contactPath } }} /> : null}
    </>
  );
}
