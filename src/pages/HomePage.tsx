import HeroFluidDashboard from "@/components/sections/hero/HeroFluidDashboard";
import FeaturesFluidUseCases from "@/components/sections/features/FeaturesFluidUseCases";
import PricingFluidPlans from "@/components/sections/pricing/PricingFluidPlans";
import MetricsSparkTiles from "@/components/sections/metrics/MetricsSparkTiles";
import TestimonialGlassSlider from "@/components/sections/testimonial/TestimonialGlassSlider";
import FaqStickyAccordion from "@/components/sections/faq/FaqStickyAccordion";
import ContactFluidForm from "@/components/sections/contact/ContactFluidForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroFluidDashboard" data-webild-section-id="HeroFluidDashboard-1" data-section="hero">
        <HeroFluidDashboard
          tag="AI Commercial Loan Specialist"
          title="Underwrite commercial loans in minutes, not days"
          mutedTitle="in minutes, not days"
          description="Meet Wes. He handles complex document analysis, risk scoring, and deal tracking so your team closes more commercial loans faster."
          primaryButton={{
            text: "Consult Wes",
            href: "#contact"
          }}
          secondaryButton={{
            text: "View features",
            href: "#services"
          }}
          variant="overview"
          dashboard={{
            appName: "Wes AI",
            menuLabel: "Menu",
            navItems: [
              {
                label: "Pipeline",
                icon: "overview"
              },
              {
                label: "Underwriting",
                icon: "file"
              },
              {
                label: "Risk Scoring",
                icon: "chart"
              },
              {
                label: "Active Deals",
                icon: "wallet"
              },
              {
                label: "Reports",
                icon: "transfer"
              }
            ],
            activeIndex: 0,
            generalLabel: "General",
            generalItems: [
              {
                label: "Settings",
                icon: "settings"
              },
              {
                label: "Help center",
                icon: "help"
              }
            ],
            pageTitle: "Underwriting Pipeline & Risk Analytics",
            greeting: "Welcome back, Ethan",
            subline: "Wes analyzed 14 commercial loan packages today with 99.4% precision.",
            stats: [
              {
                label: "Underwritten Volume",
                value: "$148.5M",
                delta: "+28% YoY",
                points: [42, 58, 75, 90, 115, 130, 148.5]
              },
              {
                label: "Avg Turnaround Time",
                value: "3.8 hrs",
                delta: "-85% turn",
                points: [24, 18, 12, 8, 5, 4, 3.8]
              },
              {
                label: "Avg DSCR Coverage",
                value: "1.45x",
                delta: "Low Risk",
                points: [1.25, 1.28, 1.32, 1.38, 1.41, 1.45]
              },
              {
                label: "AI Risk Accuracy",
                value: "99.4%",
                delta: "0 Breaches",
                points: [95, 96, 97, 98, 99, 99.4]
              }
            ],
            chart: {
              title: "Commercial Loan Underwriting Volume ($M)",
              legend: [
                "Underwritten ($M)",
                "Target ($M)"
              ],
              bars: [
                {
                  label: "Jan",
                  value: 45,
                  target: 50
                },
                {
                  label: "Feb",
                  value: 62,
                  target: 55
                },
                {
                  label: "Mar",
                  value: 78,
                  target: 65
                },
                {
                  label: "Apr",
                  value: 95,
                  target: 75
                },
                {
                  label: "May",
                  value: 120,
                  target: 90
                },
                {
                  label: "Jun",
                  value: 148,
                  target: 110
                }
              ]
            },
            trend: {
              title: "Underwriting DSCR & Covenant Risk Trend",
              labels: ["Q1 24", "Q2 24", "Q3 24", "Q4 24", "Q1 25", "Q2 25"],
              series: [
                {
                  label: "Portfolio Avg DSCR (1.45x)",
                  points: [1.28, 1.32, 1.36, 1.40, 1.43, 1.48]
                },
                {
                  label: "Min Covenant Floor (1.25x)",
                  points: [1.25, 1.25, 1.25, 1.25, 1.25, 1.25]
                }
              ]
            },
            table: {
              title: "Live Commercial Underwriting Queue",
              columns: [
                "Deal & Asset Class",
                "Underwriting Status"
              ],
              rows: [
                {
                  title: "Apex Retail Plaza",
                  meta: "$14.5M • Multi-Family",
                  value: "Approved • DSCR 1.48x"
                },
                {
                  title: "Beacon Logistics Hub",
                  meta: "$28.0M • Industrial Refi",
                  value: "Memo Ready • DSCR 1.42x"
                },
                {
                  title: "Crestview Medical Center",
                  meta: "$8.2M • Acquisition",
                  value: "Risk Scored 98/100"
                },
                {
                  title: "Harbor View Towers",
                  meta: "$42.0M • Construction",
                  value: "Docs Verified"
                }
              ]
            },
            promo: {
              title: "Automate loan intake",
              text: "Accelerate commercial underwriting with Wes AI.",
              progress: 0.88,
              button: {
                text: "Submit a Deal",
                href: "#contact"
              }
            }
          }}
          introDelay={0.2}
        />
      </div>

      <div id="services" data-webild-section="FeaturesFluidUseCases" data-webild-section-id="FeaturesFluidUseCases-1" data-section="services">
        <FeaturesFluidUseCases
          label="Key capabilities"
          variant="timeline"
          title="How Wes accelerates your pipeline"
          mutedTitle="your pipeline"
          description="From incoming application to credit memo generation, Wes manages the heavy manual lift for deal teams."
          items={[
            {
              title: "Underwriting",
              heading: "Automated credit memos in minutes.",
              description: "Extract balance sheet data, analyze tax returns, and generate credit memos automatically without manual data entry.",
              points: [
                "Instant balance sheet extraction",
                "Automated debt service ratios",
                "Standardized committee memos"
              ],
              panel: {
                variant: "status",
                icon: "file",
                title: "Credit Memos",
                meta: "Live deal",
                rows: [
                  {
                    name: "Apex Logistics Deal",
                    status: "Memo ready",
                    tone: "done"
                  },
                  {
                    name: "Beacon Retail Refi",
                    status: "Parsing tax",
                    tone: "pending"
                  },
                  {
                    name: "Crestview Plaza",
                    status: "Needs review",
                    tone: "alert"
                  }
                ],
                note: "Wes generated the credit memo for Apex Logistics with 99% data extraction precision.",
                action: "Download memo"
              }
            },
            {
              title: "Portfolio Risk",
              heading: "Continuous borrower performance tracking.",
              description: "Track active loan metrics and detect covenant breaches early with automated risk alerts and financial spreading.",
              points: [
                "Real-time covenant tracking",
                "Automated financial spreading",
                "Early risk breach alerts"
              ],
              panel: {
                variant: "metrics",
                icon: "chart",
                title: "Portfolio Health",
                meta: "Q4 Monitoring",
                stats: [
                  {
                    label: "Active loans",
                    value: "$142M",
                    delta: "+14%"
                  },
                  {
                    label: "Accuracy rate",
                    value: "99%",
                    delta: "Verified"
                  }
                ],
                chart: [
                  88,
                  92,
                  94,
                  91,
                  96,
                  98,
                  99
                ],
                chartType: "line",
                action: "View portfolio"
              }
            },
            {
              title: "Deal Flow",
              heading: "Seamless alignment across loan teams.",
              description: "Keep underwriters, bankers, and credit committees synchronized with automated workflow tracking and task handoffs.",
              points: [
                "Underwriter task assignment",
                "Banker status updates",
                "Committee voting tracking"
              ],
              panel: {
                variant: "timeline",
                icon: "tasks",
                title: "Pipeline Stage",
                meta: "5 Day SLA",
                steps: [
                  {
                    name: "Documents ingested",
                    time: "Day 1",
                    done: true
                  },
                  {
                    name: "Spread & memo built",
                    time: "Day 1",
                    done: true
                  },
                  {
                    name: "Credit review complete",
                    time: "Day 2",
                    done: true
                  },
                  {
                    name: "Committee approval",
                    time: "Day 3"
                  }
                ],
                action: "Track pipeline"
              }
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFluidPlans" data-webild-section-id="PricingFluidPlans-1" data-section="pricing">
        <PricingFluidPlans
          label="Core Benefits"
          title="Scale deal volume without scaling headcount"
          mutedTitle="without extra headcount"
          description="Standardize your credit reviews while cutting turn times across Commercial Real Estate and C&I deal packages."
          items={[
            {
              name: "Core Plan",
              price: "$499",
              period: "/month",
              description: "Standardize credit reviews while cutting turn times significantly.",
              features: [
                "Eliminate document transcription errors",
                "24/7 automated deal package ingestion",
                "Institutional credit memo output",
                "DSCR and debt yield calculations"
              ],
              button: {
                text: "Schedule demo",
                href: "#contact"
              },
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-young-attractive-businesswoman-black-shirt-black-jacket-using-her-silver-laptop-writing-reading-working-inside-her-office-work-job-building_140725-16143.jpg",
              imageAlt: "A front view young attractive businesswoman in black shirt black jacket using her silver laptop writing reading working inside her office work job building"
            },
            {
              name: "Professional",
              price: "$1,299",
              period: "/month",
              description: "Process high-velocity commercial real estate and industrial deal submissions.",
              features: [
                "CRE and C&I financial modeling",
                "Custom debt yield and LTV rules",
                "SOC2-compliant financial encryption",
                "One-click credit committee packages",
                "Priority loan desk support"
              ],
              button: {
                text: "Schedule demo",
                href: "#contact"
              },
              imageSrc: "https://img.b2bpic.net/free-photo/colleagues-discussing-project-looking-clipboard_23-2148222546.jpg",
              imageAlt: "Colleagues discussing project and looking at clipboard"
            },
            {
              name: "Enterprise",
              price: "Custom",
              period: "",
              description: "Tailored underwriting automation for institutional lenders.",
              features: [
                "Unlimited deal package processing",
                "Custom credit policy configuration",
                "Dedicated deal team onboarding",
                "Institutional security compliance",
                "Full loan origination integration"
              ],
              button: {
                text: "Contact sales",
                href: "#contact"
              },
              imageSrc: "https://img.b2bpic.net/free-photo/cybersecurity-data-protection-concept-futuristic-shield-lock_23-2151998492.jpg",
              imageAlt: "Cybersecurity and data protection concept: futuristic shield and lock"
            }
          ]}
        />
      </div>

      <div id="metrics" data-webild-section="MetricsSparkTiles" data-webild-section-id="MetricsSparkTiles-1" data-section="metrics">
        <MetricsSparkTiles
          tag="Our impact"
          title="Measured in days saved and deals closed"
          mutedTitle="Deals closed fast."
          description="Commercial lenders rely on Wes to maintain rigorous credit standards at high speed."
          items={[
            {
              value: 75,
              suffix: "%",
              label: "Reduction in turn time"
            },
            {
              value: 99,
              suffix: "%",
              label: "Financial data precision"
            },
            {
              value: 15,
              suffix: "m",
              label: "Average credit memo speed"
            },
            {
              value: 4,
              suffix: "x",
              label: "Underwriting volume scale"
            }
          ]}
          feature={{
            variant: "ring",
            label: "Hours saved per underwriter",
            value: 140,
            suffix: " hrs",
            delta: "+75%",
            points: [
              15,
              28,
              42,
              65,
              88,
              105,
              122,
              140
            ],
            imageSrc: "https://img.b2bpic.net/free-photo/blank-spiral-notebook-with-pencil-open-laptop-wooden-table_23-2148038657.jpg",
            imageAlt: "Blank spiral notebook with pencil over an open laptop on wooden table"
          }}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialGlassSlider" data-webild-section-id="TestimonialGlassSlider-1" data-section="testimonial">
        <TestimonialGlassSlider
          label="Client Stories"
          title="What commercial lenders say"
          mutedTitle="lenders say"
          description="See how deal teams use Wes to outpace competing lenders and streamline commercial loan underwriting."
          items={[
            {
              quote: "Wes changed how I approach my pipeline. We turn around terms while competitors are still opening PDFs.",
              name: "Ethan Hayes",
              role: "Commercial Broker",
              metric: "10x turnaround",
              imageSrc: "https://img.b2bpic.net/free-photo/young-businessman-happy-expression_1194-1681.jpg",
              imageAlt: "young businessman happy expression"
            },
            {
              quote: "The speed and accuracy we get from Wesley let us scale portfolio size without rushing underwriting.",
              name: "Jessica Walsh",
              role: "Head of Lending",
              metric: "99% accuracy",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-young-woman-with-glasses_23-2148415929.jpg",
              imageAlt: "Beautiful young woman with glasses"
            },
            {
              quote: "Wes provides a clear risk breakdown immediately, allowing us to make confident decisions on debt placement.",
              name: "James Foster",
              role: "Private Equity Director",
              metric: "Instant audit",
              imageSrc: "https://img.b2bpic.net/free-photo/focused-business-people-working-with-laptop_74855-4211.jpg",
              imageAlt: "Focused business people working with laptop"
            },
            {
              quote: "I handle twice the application volume now because data extraction is completely automated.",
              name: "Olivia Carter",
              role: "Loan Officer",
              metric: "2x deal volume",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-confident-business-colleagues-posing-office-building_1262-12392.jpg",
              imageAlt: "Portrait of confident business colleagues posing in office building. "
            },
            {
              quote: "Wesley is the most consistent analytical tool we have deployed across our commercial credit department.",
              name: "Caleb Murphy",
              role: "Bank Director",
              metric: "75% faster",
              imageSrc: "https://img.b2bpic.net/free-photo/thoughtful-business-leader-pointing-you_1262-5890.jpg",
              imageAlt: "Thoughtful Business Leader Pointing at You"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqStickyAccordion" data-webild-section-id="FaqStickyAccordion-1" data-section="faq">
        <FaqStickyAccordion
          label="FAQs"
          title="Questions about Wes AI"
          mutedTitle="about Wes AI"
          description="Everything you need to know about integrating Wes into your underwriting workflow."
          items={[
            {
              question: "Is my data secure?",
              answer: "Yes. We use bank-grade AES-256 encryption and read-only access for all commercial financial data processed."
            },
            {
              question: "How quickly can Wes deploy?",
              answer: "Most commercial lending firms are up and running within 48 hours of initial onboarding."
            },
            {
              question: "Can I integrate Wes with my current CRM?",
              answer: "Absolutely. Wes features native APIs to connect directly with your existing commercial loan management software."
            },
            {
              question: "How does Wes handle custom underwriting rules?",
              answer: "Wes configures to your firm's exact credit policy, analyzing DSCR, debt yield, and tenant strength according to your guidelines."
            },
            {
              question: "Does Wes replace human loan underwriters?",
              answer: "No. Wes operates as an AI specialist that automates document extraction and financial analysis, keeping your team in full control."
            },
            {
              question: "What financial documents can Wes parse?",
              answer: "Wes processes tax returns, operating statements, rent rolls, personal financial statements, and appraisals in seconds."
            }
          ]}
          contactCard={{
            title: "Have more questions?",
            description: "Speak with our team to explore custom workflows for your lending team.",
            button: {
              text: "Contact sales",
              href: "#contact"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/african-american-man-working-with-forex-market-exchange-multi-monitors-workstation-analyzing-stock-funds-capital-banking-sales-buy-sell-profit-money-financial-growth_482257-43071.jpg",
            imageAlt: "African american man working with forex market exchange on multi monitors workstation, analyzing stock funds and capital banking sales to buy and sell profit money. Financial growth."
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactFluidForm" data-webild-section-id="ContactFluidForm-1" data-section="contact">
        <ContactFluidForm
          tag="Get started"
          title="Schedule your demo with Wes AI"
          mutedTitle="with Wes AI"
          nameLabel="Full name"
          emailLabel="Work email"
          companyLabel="Company name"
          messageLabel="Message"
          submitText="Schedule a demo"
          variant="reply"
          avatars={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/displeased-frowning-grimacing-young-man_176420-17951.jpg",
              imageAlt: "Displeased frowning and grimacing young man",
              initials: "EH"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/elegant-executive-with-tablet_1098-3805.jpg",
              imageAlt: "Elegant executive with the tablet",
              initials: "JW"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/young-beautiful-brunette-business-girl-hoping-holding-jaws-biting-lip_176420-9952.jpg",
              imageAlt: "Young beautiful brunette business girl hoping holding jaws biting lip .",
              initials: "LO"
            }
          ]}
          note="Replies within 2 hours"
          successText="Demo request sent successfully."
          sendingText="Scheduling demo..."
          errorText="Submission failed. Try again."
          placeholders={{
            name: "Ethan Hayes",
            company: "Apex Capital Partners",
            message: "Share your commercial loan volume and underwriting goals..."
          }}
        />
      </div>
    </>
  );
}
