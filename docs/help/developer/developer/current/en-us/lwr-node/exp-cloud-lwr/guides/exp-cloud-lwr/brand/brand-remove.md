---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a410e8d71bf0579faf3f4f7d35b5130a2051850476cb10884bb3da931f2fe114
title: Remove SLDS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/brand/brand-remove.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-remove.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c3d139f14d69d4655608c410f86ac1209778429247cb94c14131ca4d46eda7f
products:
  - Experiences
---

# Remove SLDS

If necessary, you can remove Salesforce Lightning Design System (SLDS) from your site.

**important:** Don’t remove SLDS if you plan to use flexible layouts or any of the Lightning base components, as they rely heavily on the design system.

In Experience Builder, click **Settings** | **Advanced** | **Edit Head Markup**, and delete the following line.

```javascript
<link 
    rel="stylesheet" 
    href="{ basePath }/assets/styles/salesforce-lightning-design-system.min.css?{ versionKey }" 
/>

```

To use SLDS again later, add the code back to your head markup.

