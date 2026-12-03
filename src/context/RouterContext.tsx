import {createContext, useCallback, useContext, useEffect, useState, type ReactNode} from 'react';

interface NavigateOptions {
  preselectEnquiry?: string;
}

interface RouterContextValue {
  currentPath: string;
  preselectedEnquiry: string;
  clearPreselectedEnquiry: () => void;
  navigate: (to: string, options?: NavigateOptions) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

const PAGE_TITLES: Record<string, string> = {
  '/': 'Namor Global | Building Beyond Boundaries',
  '/about': 'About Us | Namor Global',
  '/expertise': 'Our Expertise | Namor Global',
  '/services': 'Solutions & Services | Namor Global',
  '/work': 'Our Work | Namor Global',
  '/approach': 'Our Approach | Namor Global',
  '/team': 'Our Team | Namor Global',
  '/insights': 'Insights & Updates | Namor Global',
  '/contact': 'Contact Us | Namor Global',
};

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export function RouterProvider({children}: {children: ReactNode}) {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [preselectedEnquiry, setPreselectedEnquiry] = useState<string>('');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const baseTitle =
      PAGE_TITLES[currentPath] ||
      (currentPath.startsWith('/insights/')
        ? 'Editorial Topic | Namor Global'
        : 'Namor Global | Building Beyond Boundaries');
    document.title = baseTitle;
  }, [currentPath]);

  const navigate = useCallback(
    (to: string, options?: NavigateOptions) => {
      const normalized = normalizePath(to);
      if (options?.preselectEnquiry) {
        setPreselectedEnquiry(options.preselectEnquiry);
      }
      if (normalized !== currentPath) {
        window.history.pushState({}, '', normalized);
        setCurrentPath(normalized);
      }
      window.scrollTo({top: 0, behavior: 'smooth'});
    },
    [currentPath]
  );

  const clearPreselectedEnquiry = useCallback(() => {
    setPreselectedEnquiry('');
  }, []);

  return (
    <RouterContext.Provider
      value={{currentPath, preselectedEnquiry, clearPreselectedEnquiry, navigate}}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
