import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router';
import Header from '../component/ui/Header';
import { useStore } from '../store/store';

const Layout = () => {
  const isDarkMode = useStore((state) => state.isDarkMode);
  const [hasHydrated, setHasHydrated] = useState(false);

  // Wait for hydration to avoid theme flickers
  useEffect(() => {
    const unsub = useStore.persist.onFinishHydration(() => setHasHydrated(true));
    if (useStore.persist.hasHydrated()) setHasHydrated(true);
    return () => unsub();
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
  }, [isDarkMode, hasHydrated]);

  if (!hasHydrated) return null;

  return (
    <div className="min-h-screen transition-colors duration-300">
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:py-8 md:py-16">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
