import Link from "next/link";
import Button from "@/components/Button";
import { BookOpen, Search, Target, Megaphone, ArrowRight, CheckCircle2 } from "lucide-react";

const featuredServices = [
  {
    icon: Search,
    title: "Search Visibility & Discovery",
    description: "SEO and Generative Engine Optimization to help your book be found by the right readers.",
    href: "/services#search-visibility",
  },
  {
    icon: Target,
    title: "Marketing Strategy & Distribution",
    description: "Launch plans, bookstore placement support, and coordinated events that amplify your book’s reach.",
    href: "/services#strategy",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing & Ads",
    description: "Targeted campaigns across Amazon, Meta, Google, TikTok and strategic email marketing.",
    href: "/services#digital",
  },
  {
    icon: BookOpen,
    title: "Publicity & Promotional Assets",
    description: "Media outreach, ARC distribution, reviews coordination and professional promotional materials.",
    href: "/services#publicity",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discovery",
    description: "Share your book, audience and marketing objectives so we understand your vision.",
  },
  {
    number: "02",
    title: "Strategy",
    description: "Receive a tailored marketing approach built around your goals and the realities of your market.",
  },
  {
    number: "03",
    title: "Execution",
    description: "We implement the agreed activities and campaigns with care and consistency.",
  },
  {
    number: "04",
    title: "Review & Optimization",
    description: "Progress is reviewed and opportunities for refinement are identified.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pistachio/40 via-ivory to-cream pointer-events-none" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-lemon/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-72 h-72 bg-sage/30 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 lg:pt-28 lg:pb-32">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.25em] text-hunter font-medium mb-6">
              Professional Book Marketing
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-midnight leading-tight mb-6">
              Every Book Has a Story.
              <span className="block text-hunter mt-2">
                Let&apos;s Help the World Discover Yours.
              </span>
            </h1>
            <p className="text-lg text-midnight/80 leading-relaxed mb-10 max-w-2xl">
              Strategic book marketing solutions designed to help authors increase visibility, connect with the right readers and build lasting author brands.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="/services" variant="primary">
                Explore Our Services
              </Button>
              <Button href="/contact" variant="outline">
                Work With Solomon
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Short Introduction */}
      <section className="py-20 bg-cream/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-hunter mb-6">
              Your Story Deserves to Reach Further.
            </h2>
            <p className="text-lg text-midnight/80 leading-relaxed mb-6">
              In a crowded literary landscape, talent alone is rarely enough. Strategic marketing helps authors move from being overlooked to being discovered — by the readers who will value their work most.
            </p>
            <p className="text-midnight/70 leading-relaxed">
              Solomon provides thoughtful, professional book marketing services that respect the craft of writing while applying proven approaches to visibility, audience connection and brand building.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-forest font-medium mb-3">
              What We Offer
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-midnight">
              Services Built for Authors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredServices.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group p-8 bg-white border border-sage/40 rounded-sm shadow-sm hover:shadow-md hover:border-forest/40 transition-all duration-300"
              >
                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-pistachio/60 rounded-sm text-hunter group-hover:bg-lemon/50 transition-colors duration-300">
                    <service.icon size={22} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-midnight mb-2 group-hover:text-hunter transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-midnight/70 leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <span className="inline-flex items-center text-sm font-medium text-forest group-hover:text-hunter">
                      Learn more
                      <ArrowRight size={16} className="ml-1 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button href="/services" variant="outline">
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* SEO & GEO Highlight */}
      <section className="py-20 bg-pistachio/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-forest font-medium mb-3">
                Search Visibility
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-midnight mb-6">
                Be Found Where Readers Are Looking
              </h2>
              <p className="text-midnight/80 leading-relaxed mb-6">
                Traditional search and emerging AI-powered discovery platforms are reshaping how readers find books. Solomon helps authors strengthen their presence across both.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Search Engine Optimization for author sites and book pages",
                  "Generative Engine Optimization for AI discovery platforms",
                  "Metadata, keywords and structured content strategies",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-forest mt-0.5 flex-shrink-0" />
                    <span className="text-midnight/80">{item}</span>
                  </li>
                ))}
              </ul>
              <Button href="/services#search-visibility" variant="primary">
                Explore Visibility Services
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-sage/40 to-pistachio/60 rounded-sm border border-sage/50 flex items-center justify-center">
                <div className="text-center p-8">
                  <Search size={48} className="mx-auto text-hunter mb-4 opacity-80" strokeWidth={1.25} />
                  <p className="font-serif text-2xl text-midnight/80">SEO + GEO</p>
                  <p className="text-sm text-midnight/60 mt-2">Discoverability for the modern reader</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Strategic Marketing Matters */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-midnight mb-6">
              Why Strategic Book Marketing Matters
            </h2>
            <p className="text-lg text-midnight/80 leading-relaxed">
              A strong book deserves more than hope. Clear positioning, thoughtful outreach and consistent visibility efforts help authors reach readers who are genuinely interested in their work.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Visibility",
                text: "Readers cannot buy or recommend a book they never encounter. Strategic marketing increases the chances of meaningful discovery.",
              },
              {
                title: "Connection",
                text: "The right readers respond differently than a broad, untargeted audience. Precision matters more than volume.",
              },
              {
                title: "Longevity",
                text: "Author brands built with care continue to support new releases and backlist titles over time.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-8 bg-white border border-sage/30 rounded-sm text-center"
              >
                <h3 className="font-serif text-xl font-semibold text-hunter mb-3">
                  {item.title}
                </h3>
                <p className="text-midnight/70 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Preview */}
      <section className="py-24 bg-midnight text-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-lemon font-medium mb-3">
              The Process
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
              How We Work Together
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step) => (
              <div key={step.number} className="relative">
                <span className="font-serif text-5xl font-semibold text-hunter/60 block mb-4">
                  {step.number}
                </span>
                <h3 className="font-serif text-xl font-semibold text-lemon mb-3">
                  {step.title}
                </h3>
                <p className="text-pistachio/90 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <Button href="/how-it-works" variant="lemon">
              See the Full Process
            </Button>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-midnight mb-6">
            Ready to Help Your Book Find Its Readers?
          </h2>
          <p className="text-lg text-midnight/80 leading-relaxed mb-10 max-w-2xl mx-auto">
            Whether you are preparing a launch, strengthening an existing title, or building your author presence, Solomon is ready to discuss how strategic marketing can support your goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="primary">
              Get in Touch
            </Button>
            <Button href="/services" variant="outline">
              Browse Services
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
