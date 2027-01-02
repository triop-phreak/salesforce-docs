---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b30b600b201f8706cb1f4d3dbbae4b44a2bfb5df16148d4e599cd7dcf83ee760
title: Use Components in Standalone Aura Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-standalone-apps.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-standalone-apps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40b2bd2882f898e1ce94e913095233fc590be25b5b27aea0046d76fcb3a7276b
products:
  - Salesforce Platform
---
# Use Components in Standalone Aura Apps

You can use custom Lightning web components in a standalone Aura app. Standalone apps are also called Lightning apps in the Developer Console.

The naming convention to reference a Lightning web component is `<namespace:camelCaseComponentName>`, which is the same as the naming convention for usage of a Lightning web component in an Aura component.

This standalone Aura app uses the `myComponent` Lightning web component in the default `c` namespace.


```html
<!-- sampleApp.app -->
<aura:application>
  <c:myComponent />
</aura:application>
```

**See Also**

- [Compose Aura Components from Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/interop/interop-aura-composition.md)
- [Lightning Aura Components Developer Guide: App Overview](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/apps_overview.htm)
