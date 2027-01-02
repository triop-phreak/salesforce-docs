---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 328af4c578291a0a9caf139b90762fb0fb77295ae09bf1091d0f2a55da6340ac
title: Personalize with Cookies
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/pwa-kit-managed-runtime/guides/personalize-with-cookies.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/personalize-with-cookies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bced04a8462b369e136156a55d0f7c27ae570f520111912f25026eaa26f2b75
products:
  - B2C Commerce
---
# Personalize with Cookies

In this tutorial you’ll learn how to use server-side cookies for personalization. For example, you can show different content depending on whether a shopper is new or returning such as a welcome offer banner to new shoppers and a promotional offer banner to returning shoppers.

We recommend testing the steps in a non-production environment before deploying your changes to production.

Before running the commands in this tutorial, replace any placeholders with actual values. Placeholders are formatted like this: `$PLACEHOLDER`.

## Prerequisites

To complete this tutorial:

- Use PWA Kit version 3.1.0 or later.
- On your local machine, enable server-side cookies by completing either of these steps:

  - Set the environment variable `MRT_ALLOW_COOKIES=true`.

    or

  - Pass `localAllowCookies` to the options of `runtime.CreateHandler` in `ssr.js`.

- For your chosen environment, enable server-side cookies. New projects have Server-Side Cookie Access enabled by default, so this step may already be done. Existing projects have server-side cookies turned off by default, so you must enable them by using the Managed Runtime (MRT) API or Runtime Admin:
  - **MRT API:** Call the [projects_target_partial_update](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/references/mrt-admin?meta=projects_target_partial_update) API endpoint and set `allow_cookies` to true.
  - [**Runtime Admin**](https://runtime.commercecloud.com/): Enable cookies in the [Environment Settings](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/managed-runtime-administration.html#edit-environment-settings).
- In `app/pages/home/index.jsx`, create your chosen content for new and returning shoppers. Or create other content that applies to different categories of shoppers.

## Show Different Content to New or Returning Shoppers

1. Add this JavaScript code to the homepage file in your project `app/pages/home/index.jsx`:

```jsx
import React, { useState, useEffect } from 'react';
import Cookies from 'js-cookie'

const Home = () => {
    const [isNewShopper, setIsNewShopper] = useState();

    useEffect(() => {

        // Find out if the site visitor is a new shopper by checking for the isNewShopper cookie.
        const isNewShopperCookie = Cookies.get('isNewShopper');

        // If the cookie isn't found, set it on the server and treat the site visitor as a new shopper.
        setIsNewShopper(isNewShopperCookie != null ? isNewShopperCookie === 'true' : true);
    }, []);

    return (
        {isNewShopper ? (

        // Show this message to a new shopper.
            <h1>Welcome! We're glad you're here.</h1>
        ) : (

        // Show this message to a returning shopper.
            <h1>Welcome back!</h1>
        )}

        // ... Code for the rest of your homepage
    )
}
```

2. [Deploy your bundle](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/pushing-and-deploying-bundles.html).

## Cookies and Caching

Cookies aren't part of the Managed Runtime CDN cache key, so the same cached response is served to all shoppers regardless of cookie value. Because Managed Runtime doesn't strip the `Set-Cookie` header from cacheable origin responses, a cacheable server-side rendered (SSR) response that sets a per-user cookie can be cached and replayed to other shoppers. When that happens, multiple shoppers share one cookie value, which can lead to incorrect personalization or unexpected behavior for shoppers who receive the shared cookie.

To avoid this problem, prevent any response that sets a per-user cookie from being cached with that cookie:

- Set `Cache-Control: private` or `Cache-Control: no-store` on the response. The CDN doesn't cache the response, but the browser still keeps it.
- Set `Cache-Control: no-cache="Set-Cookie"`. The CDN caches the response but excludes the `Set-Cookie` header from the cached copy.

Marking responses as `private` or `no-store` reduces your cache hit ratio, so scope these directives to the responses that actually set per-user cookies. For more information about cache lifetimes, see [Maximizing Your Cache Hit Ratio](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/maximizing-your-cache-hit-ratio.html).

## Best Practices

- Thoroughly test cookie functionality across different browsers and devices.
- Always obtain shopper consent before storing any personal information in server-side cookies.
- Ensure that your approach to personalization complies with relevant data privacy regulations such as General Data Protection Regulation (GDPR) or California Consumer Privacy Act (CCPA).
- Carefully evaluate the impact of personalization on different shopper segments to avoid unintended consequences.
- Set appropriate security attributes for your cookie, such as the HttpOnly flag to prevent client-side JavaScript access and the Secure flag for HTTPS connections.
- Set a reasonable expiration time for the cookie based on your needs. For `isNewShopper`, a long expiry time is suitable. For example, a year.

## Troubleshoot Common Errors

This section provides suggested solutions for common errors that you might encounter while using server-side cookies.

### Unexpected Results

You didn’t get the expected site behavior after you deployed code that involves server-side cookies.

**Cause:** You didn’t enable server-side cookies.

**Suggested Solution:** Enable server-side cookies as described in the [Prerequisites](#prerequisites).

### Cookie Expiration or Deletion

There are disruptions in user sessions or preferences.

**Cause:** Cookies expired or were deleted prematurely.

**Suggested Solution:**

- Review your cookies’ expiration settings and adjust them as needed to align with your desired session or persistence requirements.
- Implement mechanisms to detect and handle expired or deleted cookies gracefully, such as re-authenticating shoppers or prompting them to re-establish their preferences.
- Monitor shopper feedback and behavior to identify any patterns or issues related to cookie expiration or deletion and address them proactively.

### Inconsistent Cookie Behavior Across Pages

Sometimes cookies behave differently across different pages or components of your site, leading to inconsistencies in shopper experience.

**Cause:** Inconsistent or decentralized cookie-related logic.

**Suggested Solution:**

- Ensure that cookie-related logic, including setting and reading cookies, is applied consistently across all relevant pages and components.
- Review the flow of your application to identify any discrepancies or inconsistencies in how cookies are handled.
- Consider centralizing cookie-related logic or using a dedicated library or middleware for managing cookies to ensure uniform behavior.

## See Also

- [Conditional Rendering](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/maximizing-your-cache-hit-ratio.html#conditional-rendering)
- [Personalize with Shopper Context](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/personalize-with-shopper-context.md)
- [Shopper Context](https://developer.salesforce.com/docs/commerce/commerce-api/guide/shopper-context-api.html)
- [Storefront Preview](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/storefront-preview.html)
- [Active Data](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/active-data.html)
