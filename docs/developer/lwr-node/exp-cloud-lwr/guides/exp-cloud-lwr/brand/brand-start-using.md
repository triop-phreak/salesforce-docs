---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64a7a9760ca97e7d2832b410d39720f9b86b788518bcb08960fe74c13ce766ab
title: Enable --dxp Styling Hooks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/brand/brand-start-using.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-start-using.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0837105883f233fd85e38ceb24a0ab67fa9500fea717ff4409c326fbf0d16814
products:
  - Experiences
---

# Enable `--dxp` Styling Hooks

If you created your LWR site before Summer ’21, enable `--dxp` styling hooks by adding the DXP branding style sheets to your site.

**tip:** New LWR sites created in Summer ’21 and later automatically include these style sheets.

Click **Settings** | **Advanced** | **Edit Head Markup**, and include the following code in the Head Markup editor.

```javascript
<link rel=“stylesheet” href=“{​ basePath }/assets/styles/salesforce-lightning-design-system.min.css?{​ versionKey }” />
<link rel=“stylesheet” href=“{​ basePath }/assets/styles/dxp-site-spacing-styling-hooks.min.css?{​ versionKey }” />
<link rel=“stylesheet” href=“{​ basePath }/assets/styles/dxp-styling-hooks.min.css?{​ versionKey }” />
<link rel=“stylesheet” href=“{​ basePath }/assets/styles/dxp-slds-extensions.min.css?{​ versionKey }” />

```

**note:** Make sure that the `dxp-styling-hooks.min.css` and `dxp-slds-extension.min.css` files are loaded after `salesforce-lightning-design-system.min.css`.

