> **Note**
> This demo store is built on Hydrogen v2. If you are using a store built with the now deprecated Hydrogen 1, please see [here](https://github.com/okendo/okendo-shopify-hydrogen-demo/tree/hydrogen-1-archive).

> **Note**: there have been multiple versions of Shopify's Hydrogen demo store. If you project is based on an old version of it, consult the history of this repository.

# Demo store for Okendo's Hydrogen (React Router) components

Please read the [documentation of the `@okendo/shopify-hydrogen` library](https://www.npmjs.com/package/@okendo/shopify-hydrogen).

This demo store is simply the template created by the command `npm create @shopify/hydrogen@latest` [provided by Shopify](https://shopify.dev/docs/storefronts/headless/hydrogen/getting-started), to which the Okendo components have been added. Have a look at the commit history to see exactly what changes have been made.

The demo runs the Vue 3 widgets, server-rendered and localised: the star ratings and the reviews widget are part of the HTML sent by the server, and the reviews widget is rendered in the storefront's language.

## Localisation

The store uses Hydrogen's [subfolder localisation](https://shopify.dev/docs/storefronts/headless/hydrogen/markets): `/` is English (US), and `/de-de`, `/el-gr` and `/pt-pt` serve German, Greek and Portuguese (Portugal).

- `app/lib/i18n.ts` lists the supported locales (`SUPPORTED_LOCALES`). Each maps a path prefix to a Storefront API `language` and `country`. Edit the list to match the languages published in your store.
- `app/lib/context.ts` passes the locale of the request to `createHydrogenContext`, so every `@inContext(country: $country, language: $language)` query is localised.
- Every route lives under the optional `($locale)` segment. `app/routes/($locale).tsx` returns a 404 for a prefix that is not in `SUPPORTED_LOCALES`.
- `app/components/LocaleSelector.tsx` (in the header) links to the current page in each locale.

### Okendo widgets

- `app/root.tsx` passes the storefront's language to `getOkendoProviderData` (`language: context.storefront.i18n.language`) so the widgets run in that language, and sets `widgetVersion="vue3"` on `OkendoProvider`. Stores still on the Vue 2 widgets omit `widgetVersion` (`OkendoProvider` defaults to Vue 2) and use the Vue 2 fragments and snippet props described in the [library's documentation](https://www.npmjs.com/package/@okendo/shopify-hydrogen).
- `app/lib/fragments.ts` defines `OKENDO_PRODUCT_STAR_RATING_FRAGMENT_VUE3` (the `on_site_widgets` metafield) and `OKENDO_PRODUCT_REVIEWS_FRAGMENT_VUE3_LOCALISED`, which also selects the translated reviews widget through the `$okendoLocaleKey` variable.
- `app/routes/($locale).products.$handle.tsx` declares `$okendoLocaleKey: String!` in the product query and fills it with `getOkendoQueryVariables(storefront)`. It renders `OkendoStarRating`, `OkendoReviewsSummary`, `OkendoReviewsKeywords`, `OkendoReviews` (with `okendoOnSiteWidgetsLocalised`) and `OkendoReviewsJsonLd`, whose `productUrl` is the absolute URL of the product in the current locale. The reviews summary and keywords render only if the feature is enabled for your store in Okendo.
- The homepage and collection pages render `OkendoStarRating` from the star rating fragment; star ratings are not localised, so their queries need no `$okendoLocaleKey`.
- The translated reviews widget is server-rendered only for the languages your store is translated into in Okendo. For other languages, `OkendoReviews` renders the reviews widget in the language set in Okendo.

## Requirements

- Your store must be running Okendo Widget Plus – our newer widget offering. Upgrading is free.
- Node.js version 22 or 24.

## Start the demo store locally

- Create the file `.shopify/project.json` with the following values from your Hydrogen store:

```json
{
  "shop": "<shop-name>.myshopify.com",
  "shopName": "<shop-name>",
  "email": "<your-email>",
  "storefront": {
    "id": "gid://shopify/HydrogenStorefront/<store-id>",
    "title": "<store-title>"
  }
}
```

- Replace the two instances of `<your-okendo-subscriber-id>` in `app/root.tsx` with your Okendo subscriber ID.

Your Okendo User ID identifies your Okendo account. You can get this information from the Okendo section in the integration settings of the Okendo app.

- Run:

```bash
npm ci
npm run dev
```
