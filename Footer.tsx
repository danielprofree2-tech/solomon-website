import Link from "next/link";
import Logo from "./Logo";
import { Mail } from "lucide-react";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-midnight text-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Logo showText={true} size="md" className="[&_span]:text-ivory [&_span:last-child]:text-pistachio" />
            <p className="text-sm text-pistachio/90 leading-relaxed max-w-xs">
              Strategic book marketing solutions designed to help authors increase visibility, connect with the right readers and build lasting author brands.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-lemon">Explore</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-pistachio/90 hover:text-lemon transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-lemon">Get in Touch</h3>
            <div className="space-y-3">
              <p className="text-sm text-pistachio/90">
                Solomon<br />
                Professional Book Marketer
              </p>
              <a
                href="mailto:solomon.authorvisibility@gmail.com"
                className="inline-flex items-center gap-2 text-sm text-pistachio/90 hover:text-lemon transition-colors duration-200"
              >
                <Mail size={16} />
                solomon.authorvisibility@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-hunter/50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-pistachio/70">
            © {new Date().getFullYear()} Solomon. All rights reserved.
          </p>
          <p className="text-xs text-pistachio/70 italic font-serif">
            &ldquo;Every Book Has a Story. Let&apos;s Help the World Discover Yours.&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
}
