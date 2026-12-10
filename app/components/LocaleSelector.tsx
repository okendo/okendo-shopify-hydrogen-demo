import {Link, useLocation} from 'react-router';
import {
  getLocaleFromPathname,
  getPathWithoutLocale,
  SUPPORTED_LOCALES,
} from '~/lib/i18n';

export function LocaleSelector() {
  const {pathname, search} = useLocation();
  const selectedLocale = getLocaleFromPathname(pathname);
  const pathWithoutLocale = getPathWithoutLocale(pathname, selectedLocale);

  return (
    <nav className="ml-4 flex gap-3 text-sm" aria-label="Language">
      {SUPPORTED_LOCALES.map(({label, pathPrefix}) => (
        <Link
          key={label}
          className="aria-[current=page]:font-bold"
          reloadDocument
          aria-current={
            pathPrefix === selectedLocale.pathPrefix ? 'page' : undefined
          }
          to={`${pathPrefix}${pathWithoutLocale}${search}`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
