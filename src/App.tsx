import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { About } from './components/About';
import { BookingModal } from './components/BookingModal';
import { CiaSection } from './components/CiaSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { LeadershipSection } from './components/LeadershipSection';
import { Navbar } from './components/Navbar';
import { Timeline } from './components/Timeline';
import { VenturesSection } from './components/VenturesSection';

type ThemeMode = 'light' | 'dark';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = localStorage.getItem('ifa_portfolio_theme');
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingOptionId, setBookingOptionId] = useState<string | undefined>(undefined);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('ifa_portfolio_theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const openBooking = (optionId?: string) => {
    setBookingOptionId(optionId);
    setBookingOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF7F0] dark:bg-[#0A110E] text-[#1A2420] dark:text-[#F4F1EA] transition-colors duration-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-xl focus:bg-[#0D5C3E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFFDF8] focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0D5C3E] dark:focus:bg-[#3ECF8E] dark:focus:text-[#0A110E]"
        >
          Skip to main content
        </a>
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenBooking={() => openBooking()}
        />
        <main id="main-content">
          <Hero
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenBooking={openBooking}
          />
          <About />
          <VenturesSection onOpenBooking={openBooking} />
          <CiaSection onOpenBooking={openBooking} />
          <LeadershipSection />
          <Timeline />
          <GallerySection />
          <Contact onOpenBooking={openBooking} />
        </main>
        <Footer />
        <BookingModal
          isOpen={bookingOpen}
          initialOptionId={bookingOptionId}
          onClose={() => setBookingOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
