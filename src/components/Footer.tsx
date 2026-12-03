import {ArrowUp, MessageCircle, Phone} from 'lucide-react';
import {useRouter} from '../context/RouterContext';
import {buildWhatsAppUrl, WHATSAPP_DISPLAY_NUMBER} from '../data/namorData';

const FOOTER_LINKS = [
  {label: 'Home', path: '/'},
  {label: 'About Us', path: '/about'},
  {label: 'Our Expertise', path: '/expertise'},
  {label: 'Solutions & Services', path: '/services'},
  {label: 'Our Work', path: '/work'},
  {label: 'Our Approach', path: '/approach'},
  {label: 'Our Team', path: '/team'},
  {label: 'Insights & Updates', path: '/insights'},
  {label: 'Contact Us', path: '/contact'},
];

export default function Footer() {
  const {navigate} = useRouter();

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <footer className="relative bg-[#1a1a1a] border-t border-[#f5f5f5]/10 overflow-hidden">
      {/* Subtle red & burgundy ambient lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 85% 90%, rgba(127, 1, 31, 0.28) 0%, rgba(177, 1, 0, 0.08) 40%, transparent 75%)',
        }}
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 pt-14 sm:pt-16 pb-10">
        {/* Top Row: Large Brand Statement + Back to Top */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 sm:pb-12 border-b border-[#f5f5f5]/10">
          <div className="max-w-2xl">
            <img
              src="/assets/extracted/namor-logo.png"
              alt="Namor Global"
              className="h-11 sm:h-14 w-auto object-contain mb-5 sm:mb-6"
            />
            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#f5f5f5] leading-[1.1]">
              Building Beyond Boundaries.
            </h2>
            <p className="mt-3 text-sm sm:text-lg text-[#f5ebd0]/85">
              Powering Gaming Experiences. Connecting Communities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="min-h-[44px] px-6 py-3 text-xs font-semibold uppercase tracking-wider bg-[#b10100] hover:bg-[#7f011f] text-[#f5f5f5] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Partner With Us
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-3 text-xs font-medium uppercase tracking-wider border border-[#f5f5f5]/15 hover:border-[#b10100] text-[#f5f5f5]/80 hover:text-[#f5f5f5] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Middle Grid: Quick Links, Contact, Social */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-10 sm:py-12 border-b border-[#f5f5f5]/10">
          <div className="sm:col-span-2 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#f5f5f5]/45 mb-4">
              Navigation
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-1.5">
              {FOOTER_LINKS.map((link) => (
                <button
                  key={link.path}
                  type="button"
                  onClick={() => navigate(link.path)}
                  className="text-left text-sm text-[#f5f5f5]/75 hover:text-[#f5f5f5] transition-colors cursor-pointer py-2 min-h-[40px]"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#f5f5f5]/45 mb-4">
              WhatsApp Enquiries
            </p>
            <div className="flex flex-col gap-3 text-sm text-[#f5f5f5]/85">
              <a
                href={buildWhatsAppUrl('Hello Namor Global, I would like to discuss an enquiry.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-[#f5ebd0] transition-colors py-1"
              >
                <MessageCircle className="w-4 h-4 text-[#b10100] shrink-0" />
                <span>WhatsApp {WHATSAPP_DISPLAY_NUMBER}</span>
              </a>
              <a
                href="tel:+918949328142"
                className="inline-flex items-center gap-2.5 hover:text-[#f5ebd0] transition-colors py-1"
              >
                <Phone className="w-4 h-4 text-[#b10100] shrink-0" />
                <span>{WHATSAPP_DISPLAY_NUMBER}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#f5f5f5]/45 mb-4">
              Community &amp; Channels
            </p>
            <div className="flex flex-col gap-2 text-sm text-[#f5f5f5]/80">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#f5f5f5] transition-colors w-fit py-1.5"
              >
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#f5f5f5] transition-colors w-fit py-1.5"
              >
                Instagram
              </a>
              <a
                href="https://discord.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#f5f5f5] transition-colors w-fit py-1.5"
              >
                Discord
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#f5f5f5]/55">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span>NAMOR GLOBAL</span>
            <span aria-hidden="true">·</span>
            <span>South Asian Gaming Ecosystem Organisation</span>
          </div>
          <span className="text-[#f5ebd0] font-semibold tracking-wider">#HereForeDomination</span>
        </div>
      </div>
    </footer>
  );
}
