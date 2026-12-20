import { usePathname } from 'next/navigation';

const trim = (path) => path.replace(/\/+$/, '') || '/';

/**
 * The current-page marker for the shared header and footer, which no one page owns
 * @returns {(path: string) => object} The attributes to spread on a link: aria-current="page" on the page at
 *   that path, and on the blog's link on every list page
 */
export function useCurrent() {
  const pathname = trim(usePathname());
  return (path) => ((path === '/blog/' ? /^\/blog(\/page\/\d+)?\/?$/.test(pathname) : trim(path) === pathname) ? { 'aria-current': 'page' } : {});
}
