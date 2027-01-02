---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da7f61ebdceed340581e6f15037e50abef6819c5fc757d2c3ce3577ab8c12a70
title: Use CSS Outside Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-violation-css-outside-components.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-violation-css-outside-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2dd97395663782d034940eeec951225b90791d7d9ff21b0de9033baa0998f9b5
products:
  - AppExchange
---

# Use CSS Outside Components

The Salesforce Platform tries to ensure that each namespace is an isolated sandbox, but isolation can’t always be guaranteed. Where a namespace isolation breach occurs, one component can steal clicks from another component, or otherwise interfere with another component’s intended use. To prevent this type of abuse, don’t use CSS directives known to be incompatible with style isolation in your components.

## CSS Example

This CSS code is vulnerable because it uses absolute positioning, which is incompatible with style isolation.

```nolang
#some_element {
   position: absolute;
   right: 80px;
   top: 160px;
}
```

This CSS code prevents the vulnerability by using relative positioning.

```nolang
#some_element_revised {
   position: relative;
   right: 80px;
   top: 160px;
}
```

For more information, see [Tips for CSS in Components](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_css_tips.htm) in the Lightning Aura Components Developer Guide.

