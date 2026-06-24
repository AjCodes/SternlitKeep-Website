import { useEffect } from 'react';
import { AdventuresPage } from './pages/AdventuresPage';
import { AboutPage } from './pages/AboutPage';
import { BusinessPage } from './pages/BusinessPage';
import { ContactPage } from './pages/ContactPage';
import { EdutainmentPage } from './pages/EdutainmentPage';
import { HomePage } from './pages/HomePage';

function getPixelValue(value: string) {
  const parsedValue = Number.parseFloat(value);
  return Number.isNaN(parsedValue) ? 0 : parsedValue;
}

function scrollToCurrentHash() {
  const hashId = window.location.hash.slice(1);

  if (!hashId) {
    return;
  }

  const target = document.getElementById(decodeURIComponent(hashId));

  if (!target) {
    return;
  }

  const rootStyles = window.getComputedStyle(document.documentElement);
  const targetStyles = window.getComputedStyle(target);
  const scrollPaddingTop = getPixelValue(rootStyles.scrollPaddingTop);
  const scrollMarginTop = getPixelValue(targetStyles.scrollMarginTop);
  const targetTop = target.getBoundingClientRect().top + window.scrollY;

  window.scrollTo({
    top: targetTop - scrollPaddingTop - scrollMarginTop,
  });
}

function App() {
  // Keep routing dependency-free while the site only has static foundation pages.
  const currentPath = window.location.pathname.replace(/\/$/, '') || '/';

  useEffect(() => {
    const animationFrame = window.requestAnimationFrame(scrollToCurrentHash);

    window.addEventListener('hashchange', scrollToCurrentHash);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('hashchange', scrollToCurrentHash);
    };
  }, [currentPath]);

  // Render the next implemented page when the browser is on its route.
  if (currentPath === '/adventures') {
    return <AdventuresPage />;
  }

  // Render the Edutainment foundation on its dedicated static route.
  if (currentPath === '/edutainment') {
    return <EdutainmentPage />;
  }

  // Render the Business foundation on its dedicated static route.
  if (currentPath === '/business') {
    return <BusinessPage />;
  }

  // Render the About foundation on its dedicated static route.
  if (currentPath === '/about') {
    return <AboutPage />;
  }

  // Render the Contact foundation as the final primary site route.
  if (currentPath === '/contact') {
    return <ContactPage />;
  }

  // Fall back to the homepage for unfinished routes during the foundation phase.
  return <HomePage />;
}

export default App;
