import { Outlet } from "react-router-dom";
import NavbarLoginTab from "@/components/navbars/NavbarLoginTab";
import FooterSubscribeWordmark from "@/components/sections/footer/FooterSubscribeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarLoginTab
          brand="Wes AI"
          navItems={[
            {
              name: "Capabilities",
              href: "#services"
            },
            {
              name: "Impact",
              href: "#pricing"
            },
            {
              name: "Results",
              href: "#metrics"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Request Demo",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Log in",
            href: "#"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterSubscribeWordmark
          brand="Wes AI"
          description="AI-powered commercial loan specialist engineered for high-velocity underwriting, fast deal evaluation, and structured credit workflows."
          subscribe={{
            placeholder: "Enter your work email",
            button: "Subscribe"
          }}
          columns={[
            {
              title: "Platform",
              links: [
                {
                  text: "Overview",
                  href: "#hero"
                },
                {
                  text: "Capabilities",
                  href: "#services"
                },
                {
                  text: "Efficiency Metrics",
                  href: "#metrics"
                },
                {
                  text: "Pricing",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About Wes",
                  href: "#hero"
                },
                {
                  text: "Lender Proof",
                  href: "#testimonial"
                },
                {
                  text: "Security & Trust",
                  href: "#faq"
                },
                {
                  text: "Contact Sales",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Resources",
              links: [
                {
                  text: "Underwriting FAQ",
                  href: "#faq"
                },
                {
                  text: "Pipeline Metrics",
                  href: "#metrics"
                },
                {
                  text: "Workflow Solutions",
                  href: "#services"
                },
                {
                  text: "Schedule Demo",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Legal",
              links: [
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                },
                {
                  text: "Security Governance",
                  href: "#"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "LinkedIn",
              href: "#"
            },
            {
              text: "X / Twitter",
              href: "#"
            },
            {
              text: "YouTube",
              href: "#"
            }
          ]}
          copyright={
            <>
              © 2026 Wes AI powered by{" "}
              <a
                href="https://occidentcapitaladvisors.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline transition-colors hover:text-foreground"
              >
                Occident Capital Advisors, LLC
              </a>
              . All rights reserved.
            </>
          }
          successText="Subscribed"
          sendingText="Sending..."
          errorText="Not sent, please try again"
        />
      </footer>
    </div>
  );
}
