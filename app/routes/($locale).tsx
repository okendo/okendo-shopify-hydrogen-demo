import type {Route} from './+types/($locale)';
import {getLocaleFromRequest} from '~/lib/i18n';

export function loader({params, request}: Route.LoaderArgs) {
  const {pathPrefix} = getLocaleFromRequest(request);

  if (params.locale && `/${params.locale.toLowerCase()}` !== pathPrefix) {
    throw new Response(null, {status: 404});
  }

  return null;
}
