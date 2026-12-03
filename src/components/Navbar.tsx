import {Menu, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useState} from 'react';
import {useRouter} from '../context/RouterContext';

const NAV_ITEMS = [
  {label: 'Home', path: '/'},
  {label: 'About', path: '/about'},
  {label: 'Expertise', path: '/expertise'},
  {label: 'Services', path: '/services'},
  {label: 'Our Work', path: '/work'},
  {label: 'Team', path: '/team'},
  {label: 'Insights', path: '/insights'},
  {label: 'Contact', path: '/contact'},
];

const MOBILE_ALL_ITEMS = [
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

export default function Navbar() {
  const {currentPath, navigate} = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-6 pt-2.5 sm:pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto max-w-[1380px] rounded-xl border transition-all duration-300 ${
            scrolled
              ? 'bg-[#1a1a1a]/94 border-[#f5f5f5]/15 shadow-[0_18px_50px_rgba(0,0,0,0.65)]'
              : 'bg-[#1a1a1a]/72 border-[#f5f5f5]/10 shadow-[0_12px_36px_rgba(0,0,0,0.35)]'
          } backdrop-blur-xl px-3.5 sm:px-5 xl:px-6 py-2 sm:py-2.5 flex items-center justify-between gap-3 lg:gap-4 xl:gap-8`}
        >
          {/* Left: Official Namor Global Logo */}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#b10100] rounded cursor-pointer py-0.5"
            aria-label="Namor Global Home"
          >
            <img
              src="/assets/extracted/namor-logo.png"
              alt="Namor Global"
              className="h-8 sm:h-9 xl:h-10 w-auto object-contain"
            />
          </button>

          {/* Center: Laptop & Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-3.5 xl:gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.path);
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => navigate(item.path)}
                  className={`relative py-2 text-[12.5px] xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                    active
                      ? 'text-[#f5f5f5]'
                      : 'text-[#f5f5f5]/72 hover:text-[#f5f5f5]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{type: 'spring', stiffness: 420, damping: 34}}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#b10100]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Primary CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="hidden sm:inline-flex items-center justify-center px-4 xl:px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#f5f5f5] bg-[#b10100] hover:bg-[#7f011f] border border-[#b10100] rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_8px_24px_rgba(177,1,0,0.3)]"
            >
              LET&apos;S TALK
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#f5f5f5]/15 bg-[#1a1a1a]/80 text-[#f5f5f5] hover:border-[#b10100] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Full-Screen Dark Glass Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.25}}
            className="fixed inset-0 z-50 bg-[#1a1a1a]/98 backdrop-blur-2xl flex flex-col justify-between p-5 sm:p-8 overflow-y-auto lg:hidden"
          >
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  navigate('/');
                }}
                aria-label="Namor Global Home"
              >
                <img
                  src="/assets/extracted/namor-logo.png"
                  alt="Namor Global"
                  className="h-9 w-auto object-contain"
                />
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#f5f5f5]/15 text-[#f5f5f5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="my-6 flex flex-col gap-1.5">
              {MOBILE_ALL_ITEMS.map((item, idx) => {
                const active = isActive(item.path);
                return (
                  <motion.button
                    key={item.path}
                    type="button"
                    initial={{opacity: 0, x: -14}}
                    animate={{opacity: 1, x: 0}}
                    transition={{delay: idx * 0.03, duration: 0.25}}
                    onClick={() => {
                      setMobileOpen(false);
                      navigate(item.path);
                    }}
                    className={`flex items-center justify-between min-h-[44px] py-2.5 px-3.5 rounded-lg text-left font-display text-lg sm:text-xl font-semibold transition-colors ${
                      active
                        ? 'text-[#f5f5f5] bg-[#7f011f]/25 border border-[#b10100]/40'
                        : 'text-[#f5f5f5]/78 hover:text-[#f5f5f5]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="h-2 w-6 bg-[#b10100]" />}
                  </motion.button>
                );
              })}
            </nav>

            <div className="border-t border-[#f5f5f5]/10 pt-5 flex flex-col gap-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  navigate('/contact');
                }}
                className="w-full min-h-[48px] py-3.5 px-6 text-sm font-semibold uppercase tracking-wider text-[#f5f5f5] bg-[#b10100] rounded-lg"
              >
                LET&apos;S TALK
              </button>
              <p className="text-xs text-[#f5ebd0]/75 tracking-widest uppercase text-center">
                #HereForeDomination
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
