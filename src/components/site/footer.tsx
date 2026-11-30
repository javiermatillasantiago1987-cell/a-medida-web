import Link from "next/link";

import { AmedidaLogo } from "@/components/brand/amedida-logo";
import { contactPageContent } from "@/content/contact";
import { navigationItems } from "@/content/navigation";
import { siteContent } from "@/content/site";

export function Footer() {
  const { emailCta } = contactPageContent.contact;

  return (
    <footer className="border-t border-dark bg-dark text-primary-foreground">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-8 sm:px-6 md:grid-cols-[1fr_auto_auto] md:items-start">
        <div>
          <Link href="/" aria-label="A-Medida · Inicio" className="inline-block">
            <AmedidaLogo variant="footer" className="w-44 sm:w-48" />
          </Link>
          <p className="mt-3 text-sm text-dark-muted">{siteContent.footer.locationLine}</p>
        </div>
        <nav aria-label="Enlaces del pie de página">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-3 md:grid-cols-2">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <Link className="inline-block py-1 text-dark-muted transition-colors hover:text-primary-foreground" href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li><Link className="inline-block py-1 text-dark-muted transition-colors hover:text-primary-foreground" href="/tecnologia">Tecnología</Link></li>
            <li><Link className="inline-block py-1 text-dark-muted transition-colors hover:text-primary-foreground" href="/sectores">Sectores</Link></li>
          </ul>
        </nav>
        <address className="text-sm not-italic">
          <a className="inline-block py-2 underline transition-colors hover:text-dark-muted" href={emailCta.href}>
            {emailCta.label}
          </a>
        </address>
      </div>
      <div className="mx-auto w-full max-w-6xl border-t border-white/15 px-4 py-4 text-xs text-dark-muted sm:px-6">
        <p>{siteContent.footer.copyright}</p>
      </div>
    </footer>
  );
}
