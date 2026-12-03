import {AnimatePresence, MotionConfig, motion} from 'motion/react';
import {useState} from 'react';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import {RouterProvider, useRouter} from './context/RouterContext';
import AboutPage from './pages/AboutPage';
import ApproachPage from './pages/ApproachPage';
import ContactPage from './pages/ContactPage';
import ExpertisePage from './pages/ExpertisePage';
import HomePage from './pages/HomePage';
import InsightsPage from './pages/InsightsPage';
import ServicesPage from './pages/ServicesPage';
import TeamPage from './pages/TeamPage';
import WorkPage from './pages/WorkPage';

function PageView() {
  const {currentPath} = useRouter();

  const renderPage = () => {
    if (currentPath === '/') return <HomePage />;
    if (currentPath === '/about') return <AboutPage />;
    if (currentPath === '/expertise') return <ExpertisePage />;
    if (currentPath === '/services') return <ServicesPage />;
    if (currentPath === '/work') return <WorkPage />;
    if (currentPath === '/approach') return <ApproachPage />;
    if (currentPath === '/team') return <TeamPage />;
    if (currentPath === '/insights') return <InsightsPage />;
    if (currentPath.startsWith('/insights/')) {
      const slug = currentPath.slice('/insights/'.length);
      return <InsightsPage slug={slug} />;
    }
    if (currentPath === '/contact') return <ContactPage />;
    return <HomePage />;
  };

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={currentPath}
        initial={{opacity: 0, y: 8}}
        animate={{opacity: 1, y: 0}}
        exit={{opacity: 0, y: -8}}
        transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
        className="min-h-screen"
      >
        {renderPage()}
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  const [showLoader, setShowLoader] = useState(true);

  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <div className="min-h-screen bg-[#1a1a1a] text-[#f5f5f5] flex flex-col overflow-x-hidden">
          {showLoader && <LoadingScreen onComplete={() => setShowLoader(false)} />}
          <Navbar />
          <div className="flex-1">
            <PageView />
          </div>
          <Footer />
        </div>
      </RouterProvider>
    </MotionConfig>
  );
}
