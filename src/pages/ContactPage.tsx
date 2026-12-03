import {ExternalLink, MessageCircle, Phone} from 'lucide-react';
import {motion} from 'motion/react';
import {useEffect, useState} from 'react';
import ContactForm from '../components/ContactForm';
import GlassCard from '../components/GlassCard';
import {useRouter} from '../context/RouterContext';
import {
  buildWhatsAppUrl,
  ENQUIRY_OPTIONS,
  WHATSAPP_DISPLAY_NUMBER,
} from '../data/namorData';

export default function ContactPage() {
  const {preselectedEnquiry, clearPreselectedEnquiry} = useRouter();
  const [activeEnquiry, setActiveEnquiry] = useState(
    preselectedEnquiry || ENQUIRY_OPTIONS[0]
  );

  useEffect(() => {
    if (preselectedEnquiry) {
      setActiveEnquiry(preselectedEnquiry);
      clearPreselectedEnquiry();
    }
  }, [preselectedEnquiry, clearPreselectedEnquiry]);

  const directWhatsAppHref = buildWhatsAppUrl(
    `Hello Namor Global, I would like to discuss ${activeEnquiry}.`
  );

  return (
    <div className="pt-24 sm:pt-32 lg:pt-40 pb-16 sm:pb-20 lg:pb-28 bg-[#1a1a1a]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct WhatsApp Business Info & Focus Areas */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 space-y-7 sm:space-y-8"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b10100] mb-3 sm:mb-4">
                Contact Us
              </p>
              <h1 className="font-display text-3xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-[#f5f5f5] leading-[1.03]">
                LET&apos;S BUILD
                <br />
                WHAT&apos;S NEXT.
              </h1>
              <p className="mt-4 font-display text-lg font-semibold text-[#f5ebd0]">
                Your vision. Our execution.
              </p>
              <p className="mt-4 text-sm sm:text-base text-[#f5f5f5]/78 leading-relaxed">
                Whether you are a game developer, publisher, gaming brand or industry stakeholder,
                connect with our team directly on WhatsApp to discuss your project and explore
                opportunities to collaborate.
              </p>
            </div>

            {/* Direct Business Enquiries via WhatsApp */}
            <GlassCard variant="red" className="p-6 sm:p-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f5ebd0]">
                WhatsApp Business Enquiries
              </p>
              <div className="space-y-3 text-sm sm:text-base text-[#f5f5f5]">
                <a
                  href={directWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl bg-[#1a1a1a]/80 border border-[#b10100]/45 hover:border-[#b10100] px-4 py-3 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle className="w-4 h-4 text-[#b10100] shrink-0" />
                    <span>Chat on WhatsApp · {WHATSAPP_DISPLAY_NUMBER}</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#f5ebd0] shrink-0" />
                </a>
                <a
                  href="tel:+918949328142"
                  className="flex items-center gap-3 hover:text-[#f5ebd0] transition-colors py-1 px-1"
                >
                  <Phone className="w-4 h-4 text-[#b10100] shrink-0" />
                  <span>{WHATSAPP_DISPLAY_NUMBER}</span>
                </a>
              </div>
            </GlassCard>

            {/* Interactive Let's Talk About Selectors */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f5f5f5]/55 mb-3 sm:mb-4">
                Let&apos;s Talk About
              </p>
              <div className="flex flex-wrap gap-2.5">
                {ENQUIRY_OPTIONS.map((topic) => {
                  const selected = activeEnquiry === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setActiveEnquiry(topic)}
                      className={`min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        selected
                          ? 'bg-[#b10100] border-[#b10100] text-[#f5f5f5]'
                          : 'bg-[#1a1a1a]/80 border-[#f5f5f5]/15 text-[#f5f5f5]/75 hover:border-[#f5f5f5]/40'
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Functional Contact Form */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <ContactForm initialEnquiryType={activeEnquiry} />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
