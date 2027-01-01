---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 468091b94c480f3f64874a3b93abc6ddf6d8184bcb93271458e02a7d0a9a9337
title: Example Sitemap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/web-integration/example-sitemap.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/example-sitemap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4aaf2ab0d59025d4f0e5130e89a070629368332532846ea1e734bbaf687bc604
products:
  - Salesforce Personalization
---
# Example Sitemap

Here's an example of a Salesforce Interactions SDK sitemap that tracks user engagement when a visitor lands on the homepage and identifies content zones where personalized content can be injected.

**important:** This example Sitemap is for reference only. Avoid using this Sitemap code or the provided frontend logic in your own implementation as it may not produce the same results.

```javascript
/* ========= START: PERSONALIZATION INITIALIZATION ========= */
SalesforceInteractions.Personalization.Config.initialize({
  customFlickerDefenseConfig: {
    redisplayTimeoutMilliseconds: 2000,
    renderPersonalizationAfterTimeoutElapsed: false,
  },
});
/* ========= END: PERSONALIZATION INITIALIZATION ========= */
SalesforceInteractions.init({
  personalization: {
    dataspace: "default",
  },
  consents: [
    {
      purpose: SalesforceInteractions.ConsentPurpose.Tracking,
      provider: "Example Consent Manager",
      status: SalesforceInteractions.ConsentStatus.OptIn,
    },
  ],
}).then(() => {
  const sitemapConfig = {
    pageTypeDefault: {
      name: "default",
      interaction: {
        name: "default",
        eventType: "userEngagement",
      },
    },
    pageTypes: [
      {
        name: "home",

        isMatch: () => window.location.pathname === "/",

        interaction: {
          name: "home view",
          eventType: "userEngagement",
        },
        contentZones: [
          { name: "recommendations_1", selector: "section.product_recs" },
          { name: "recommendations_2", selector: "div#customer-stories" },
        ],
      },
    ],
  };
  SalesforceInteractions.initSitemap(sitemapConfig);
  /* === SPA Websites === */
  let currentUrl = window.location.href;
  setInterval((_) => {
    if (currentUrl !== window.location.href) {
      currentUrl = window.location.href;
      SalesforceInteractions.reinit();
    }
  }, 500);
});
```
