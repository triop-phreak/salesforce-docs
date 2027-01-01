---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2017a955618ed3135195fa82bb196c46c4c412c6ec3d18f8379196525e5e7491
title: Create a Configurable Site Logo Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/brand/brand-logo.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-logo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb44523e9379ca81d4e974018e2be946c42b68276dfd57fe295cf8228c77f314
products:
  - Experiences
---

# Create a Configurable Site Logo Component

Use the `--dxp-s-site-logo-path` and `--dxp-s-site-logo-url` global styling hooks to create an easily configurable site logo component that you can add to your site pages. When you update the Site Logo property in the Images tab of the Theme panel, the system automatically updates any component that references the hooks.

## Site Logo Styling Hooks

Let’s take a closer look at the site logo `--dxp` styling hooks.

-   `--dxp-s-site-logo-path` stores the path to the image, which can be consumed in JavaScript and HTML.
-   `--dxp-s-site-logo-url` stores the site logo path surrounded by `url(.)`, which can be consumed in CSS properties.

For example:

```nolang
:root {
  --dxp-s-site-logo-path: "/cms/delivery/media/MCKW5KMZTF2BBFDLWWZG2MOVLLXA"
  --dxp-s-site-logo-url: url("/cms/delivery/media/MCKW5KMZTF2BBFDLWWZG2MOVLLXA")
}
```

This JavaScript code sample uses `--dxp-s-site-logo-path` to set the image `src`.

```nolang
const root = document.querySelector('html');
const logoPath = getComputedStyle(root).getPropertyValue('--dxp-s-site-logo-path');
const imgEl = document.createElement('img');
imgEl.src = logoPath;
```

This CSS code sample uses `--dxp-s-site-logo-url` to set the site logo as a background image.

```nolang
.logo-container {
    background-image: var(--dxp-s-site-logo-url);
    background-position: center;
    background-repeat: no-repeat;
    background-size: contain;
    max-width: 100%;
}
```

## The Site Logo Property in Experience Builder

The Site Logo property in Experience Builder uses Salesforce CMS images, so you must first add your LWR site as a channel in a CMS workspace in the Digital Experiences app.

Then to add an image in the Images tab of the Theme panel, you must also be a contributor in that CMS workspace. For more information, see [Salesforce CMS](https://help.salesforce.com/s/articleView?id=xcloud.community_managed_content_overview.htm&type=5).

![The Images tab in the Theme panel](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_branding_images.png)

Finally, if the site logo is used on public pages, enable **Let guest users view asset files and CMS content available to the site** in the Administration workspace under Preferences.

