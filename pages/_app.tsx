import type { AppProps } from 'next/app';
import '../styles/globals.css';

/**
 * Custom App component to initialise pages.  It imports the global CSS
 * stylesheet so that Tailwind preflight, custom fonts and backgrounds
 * apply across the entire site.  Without this file Next.js will not
 * include your global styles.
 */
export default function MyApp({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}