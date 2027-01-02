---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f52f2cf64e026e03301536c37bcab0a7d5cdda25e7a74b2fe2b7dbc1036d2152
title: Canvas App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/force/canvasApp/force-canvas-app.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-canvas-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7604bad60cb06ff9663279385a300384785d250ccace9cf6b1f77f5bddbd90b8
products:
  - Salesforce Platform
---
# Canvas App

**`force:canvasApp`**

Embeds a Force.com Canvas app in an Aura component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**


A `force:canvasApp` component represents a canvas app that's embedded in your Aura component. You can create a web app in the language of your choice and expose it in Salesforce as a canvas app. Use the Canvas App Previewer to test and debug the canvas app before embedding it in an Aura component.

If you have a namespace prefix, specify it using the `namespacePrefix` attribute. Either the `developerName` or `applicationName` attribute is required. This example embeds a canvas app in an Aura component.

```xml
<aura:component>
    <force:canvasApp developerName="MyCanvasApp" namespacePrefix="myNamespace" />
</aura:component>
```

`Sfdc.canvas` is not supported for use with Aura components. For more information on building canvas apps, see the [Canvas Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_connect.meta/platform_connect/).



**Specifications**



