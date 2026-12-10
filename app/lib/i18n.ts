import type {I18nBase} from '@shopify/hydrogen';
import {useLocation} from 'react-router';

export const DEFAULT_LOCALE: I18nLocale = {
  language: 'EN',
  country: 'US',
  pathPrefix: '',
  label: 'English (US)',
};

export const SUPPORTED_LOCALES: I18nLocale[] = [
  DEFAULT_LOCALE,
  {language: 'DE', country: 'DE', pathPrefix: '/de-de', label: 'Deutsch'},
  {language: 'EL', country: 'GR', pathPrefix: '/el-gr', label: 'Ελληνικά'},
  {language: 'PT_PT', country: 'PT', pathPrefix: '/pt-pt', label: 'Português'},
];

export function getLocaleFromRequest(request: Request): I18nLocale {
  return getLocaleFromPathname(new URL(request.url).pathname);
}

export function getLocaleFromPathname(pathname: string): I18nLocale {
  const firstPathPart = pathname
    .split('/')[1]
    ?.replace(/\.data$/, '')
    .toLowerCase();

  return (
    SUPPORTED_LOCALES.find(
      ({pathPrefix}) => pathPrefix && pathPrefix === `/${firstPathPart}`,
    ) ?? DEFAULT_LOCALE
  );
}

export function getPathWithoutLocale(
  pathname: string,
  locale: I18nLocale,
): string {
  if (!locale.pathPrefix) {
    return pathname;
  }
  return pathname.slice(locale.pathPrefix.length) || '/';
}

export function useLocalisedPath(): (path: string) => string {
  const {pathPrefix} = getLocaleFromPathname(useLocation().pathname);
  return (path) => `${pathPrefix}${path}`;
}

export interface I18nLocale extends I18nBase {
  pathPrefix: string;
  label: string;
}
