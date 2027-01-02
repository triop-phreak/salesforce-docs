---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb6ce74df726b8ca8adc8776fa831e5d6f1daca1004efd51ebc443728e35f48e
title: Set Up Content Zones
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/web-integration/configure-web-personalization/set-up-content-zones.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/set-up-content-zones.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f4658872a77d3c7aefcaea679df60ac40cd8810bda4c9711f2e0ab3af6ba2e0
products:
  - Salesforce Personalization
---
# Set Up Content Zones

Use content zones to designate areas on web pages across your website as targets for rendering personalized content from Personalization. You can define content zones in the Interactions SDK Sitemap either globally or for a specific page type. The content zones that you define in the Sitemap are then made available to personalization experience developers via Web Personalization Manager (WPM).

## Content Zone Fields

A content zone contains two fields — a `name` and a `selector`.

| Field Name | Type   | Required | Description                                                                                     |
| ---------- | ------ | -------- | ----------------------------------------------------------------------------------------------- |
| `name`     | String | Yes      | The name of the content zone. For example, `global_popup` and `product_detail_recommendations`. |
| `selector` | String | No       | The CSS selector of the web page element that the content zone targets.                         |

## Define a Content Zone

You can define content zones in the Interactions SDK Sitemap globally using the `global` configuration. Alternatively, you can define content zones for specific page types using the `pageTypes` configuration.

**Example:** Defining content zones in the `global` configuration of the Sitemap.

```javascript
const config = {
  global: {
    contentZones: [
      { name: "global_popup" },
      { name: "global_infobar" },
      { name: "global_footer", selector: "footer.global-footer" },
    ],
  },
};
```

**Example:** Defining content zones in the pageTypes configuration of the Sitemap.

```javascript
...
pageTypes: [
  {
    name: "home",
    isMatch: () => /^\/$/.test(window.location.pathname),
    interaction: {
      name: "Homepage",
    },
    contentZones: [
      { name: "recommendations_1", selector: "section.product_recs" },
      { name: "recommendations_2", selector: "div#customer-stories" },
    ],
  },
],
...
```
