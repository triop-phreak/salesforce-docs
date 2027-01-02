---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 296d5c840bb652cd1044a27462af839608fa34f1b58d80f0dc2b19f4d88bd963
title: Head Markup in LWR Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/template/template-differences-markup.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/template-differences-markup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3830a93e3d9e56902e1312619c9fe955ab40ac665682dda58baa63be17140486
products:
  - Experiences
---

# Head Markup in LWR Sites

With LWR sites in Experience Cloud, you have complete control over the head markup included on the page. Now, when you open the Head Markup window, you can access this default markup.

```nolang
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Welcome to LWC Communities!</title>

<link rel="stylesheet" href="{ basePath }/assets/styles/styles.css?{ versionKey }" />

<!-- webruntime-branding-shared stylesheets -->
<link rel="stylesheet" href="{ basePath }/assets/styles/salesforce-lightning-design-system.min.css?{ versionKey }" />
<link rel="stylesheet" href="{ basePath }/assets/styles/dxp-site-spacing-styling-hooks.min.css?{ versionKey }" />
<link rel="stylesheet" href="{ basePath }/assets/styles/dxp-styling-hooks.min.css?{ versionKey }" />
<link rel="stylesheet" href="{ basePath }/assets/styles/dxp-slds-extensions.min.css?{ versionKey }" />
<!-- webruntime-branding-shared stylesheets -->
```

In Aura sites, this markup isn’t exposed in the Head Markup window, but with LWR sites, you can edit:

-   The meta charset tag, which specifies the character set to use. This specification is a best practice.
-   The title tag, which controls the default title of your site that appears in the browser tab.
-   Links to the default style sheets that control the site’s appearance. One link is for Salesforce Lightning Design System (SLDS) and the others are internal style sheets used by the base template. Although you can’t edit the style sheets directly, you can [remove them](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/brand/brand-remove.md).

**tip:** You can also use this section to include global JavaScript from third-party libraries using the [`<x-oasis-script>`](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/advanced-customizations/advanced-privileged-script.md) privileged script tag.

You can use the `{ basePath }` and `{ versionKey }` variable references in your head markup as you want. For example, if your site URL is `https://site.acme.com/service`, then `{ basePath }` returns `service`, which allows you to reference relative URLs.

`{ versionKey }` is a unique id that’s used to refer to a current published state, which you can use for caching and performance purposes. Every time the site is republished, the `versionKey` changes.

**See Also**  


-   [Integrate Third-Party Libraries Using the Privileged Script Tag](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/advanced-customizations/advanced-privileged-script.md)
-   [*Salesforce Help*: Add Markup to the Page \<head\> to Customize Your Site](https://help.salesforce.com/articleView?id=experience.community_builder_page_head.htm&type=5)

