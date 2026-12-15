import type { CSSProperties } from "react";
import { Section } from "@/src/components/layout/Section";
import { SectionHeading } from "@/src/components/layout/SectionHeading";
import { ContactForm } from "@/src/components/contact/ContactForm";
import { siteConfig } from "@/src/data/site";

/**
 * Server Component.
 * Renders contact info and mounts the ContactForm client island for interactivity.
 */
export function ContactSection() {
  const { email, contact } = siteConfig;

  return (
    <Section id="contact" className="border-t border-border">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <div data-reveal="fade-up">
            <SectionHeading
              eyebrow="Contact"
              title="Let's Work Together"
              description="Available for freelance work, collaborations, and game asset commissions. If you have a project in mind, I'd love to hear about it."
            />
          </div>

          <div className="mt-10 space-y-8">
            <div data-reveal="fade-up" style={{ "--reveal-delay": "80ms" } as CSSProperties}>
              <p className="text-[11px] font-medium tracking-[0.18em] text-muted-2 uppercase">
                Email
              </p>
              <a
                href={`mailto:${email}`}
                className="mt-3 inline-block text-base font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors duration-300 hover:decoration-accent"
              >
                {email}
              </a>
            </div>

            <div data-reveal="fade-up" style={{ "--reveal-delay": "140ms" } as CSSProperties}>
              <p className="text-[11px] font-medium tracking-[0.18em] text-muted-2 uppercase">
                ArtStation
              </p>
              <a
                href={contact.artstationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-base text-foreground transition-colors duration-300 hover:text-accent"
              >
                <span>{contact.artstationLabel}</span>
                <span aria-hidden="true" className="text-muted-2">↗</span>
              </a>
              <p className="mt-2 text-sm text-muted-2 break-all">{contact.artstationUrl}</p>
            </div>

            <div data-reveal="fade-up" style={{ "--reveal-delay": "200ms" } as CSSProperties}>
              <p className="text-[11px] font-medium tracking-[0.18em] text-muted-2 uppercase">
                Fiverr
              </p>
              <a
                href={contact.fiverrUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-base text-foreground transition-colors duration-300 hover:text-accent"
              >
                <span>{contact.fiverrLabel}</span>
                <span aria-hidden="true" className="text-muted-2">↗</span>
              </a>
              <p className="mt-2 text-sm text-muted-2 break-all">{contact.fiverrUrl}</p>
            </div>

            <div data-reveal="fade-up" style={{ "--reveal-delay": "260ms" } as CSSProperties}>
              <p className="text-[11px] font-medium tracking-[0.18em] text-muted-2 uppercase">
                Discord
              </p>
              <a
                href={contact.discordUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-base text-foreground transition-colors duration-300 hover:text-accent"
              >
                <span>{contact.discordHandle}</span>
                <span aria-hidden="true" className="text-muted-2">↗</span>
              </a>
              <p className="mt-2 text-sm text-muted-2">omerspac</p>
            </div>
          </div>

          <div data-reveal="fade-up" style={{ "--reveal-delay": "320ms" } as CSSProperties} className="mt-10 border-t border-border pt-6">
            <p className="text-sm leading-7 text-muted">
              Prefer email? Use the address above or the form - I&apos;ll respond as soon as I can.
            </p>
          </div>
        </div>

        <div
          data-reveal="fade-left"
          style={{ "--reveal-delay": "120ms" } as CSSProperties}
          className="border border-border bg-background-elevated/30 p-6 sm:p-8"
        >
          <p className="text-[11px] font-medium tracking-[0.18em] text-muted-2 uppercase">
            Send a message
          </p>
          <p className="mt-3 text-sm leading-7 text-muted">
            Fill out the form and I&apos;ll get back to you.
          </p>
          <p className="mt-3 text-sm leading-7 text-muted text-red-500">
            <b>(NOTE: EMAIL SERVICE IS DOWN. PLEASE CONTACT THROUGH OTHER LINKS)</b>
          </p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </Section>
  );
}
