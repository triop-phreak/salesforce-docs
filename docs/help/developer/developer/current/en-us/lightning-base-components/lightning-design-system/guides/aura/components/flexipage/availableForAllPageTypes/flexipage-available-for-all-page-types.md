---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a071d826fb735a0446b36b961985b762f4bdc615d09282d6eab2995d9bf1f50
title: Available For All Page Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/flexipage/availableForAllPageTypes/flexipage-available-for-all-page-types.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/flexipage-available-for-all-page-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bd6201c8c7f0d946c19c1aecdf3975e69ee32582340acbff513f45270f74c28
products:
  - Salesforce Platform
---
# Available For All Page Types

The `flexipage:availableForAllPageTypes` interface enables a component to be used on a page via the Lightning App Builder.

**For Use In**

Lightning Experience, Salesforce Mobile App


**Develop**


To make your component available for record pages and any other type of page, implement the `flexipage:availableForAllPageTypes` interface.

If your component is designed for record pages only, use the [`flexipage:availableForRecordHome` interface](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/flexipage-available-for-record-home.html) instead.

Here's an example of a component that can be used in Lightning App Builder for a page.

```xml
<aura:component implements="flexipage:availableForAllPageTypes" access="global">
    <aura:attribute name="greeting" type="String" default="Hello" access="global" />
    <aura:attribute name="subject" type="String" default="World" access="global" />

    <div style="box">
      <span class="greeting">{!v.greeting}</span>, {!v.subject}!
    </div>
</aura:component>
```

For more information, see the [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_config_for_app_builder.htm).



**Specifications**


![No specifications to show](https://developer.salesforce.com/media/no-specs.png)


