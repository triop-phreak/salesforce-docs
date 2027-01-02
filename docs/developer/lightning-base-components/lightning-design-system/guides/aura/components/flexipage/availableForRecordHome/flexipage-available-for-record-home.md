---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 803495a53413094daae8f8ed8f3744ece0b4bf3155d468634a5686ba98070795
title: Available For Record Home
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/flexipage/availableForRecordHome/flexipage-available-for-record-home.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/flexipage-available-for-record-home.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae64d9eb2fada14713674dc46c7d4e92b5621fb08abb06d9758531aaabc15269
products:
  - Salesforce Platform
---
# Available For Record Home

The `flexipage:availableForRecordHome` interface enables a component to be used on a record home page via the Lightning App Builder.

**For Use In**

Lightning Experience, Salesforce Mobile App


**Develop**


To make your component available for record pages only, implement the `flexipage:availableForRecordHome` interface.

If your component is designed for record pages and any other type of page, use the `flexipage:availableForAllPageTypes` interface instead.

Here's an example of a component that can be used on a record page

```xml
<aura:component implements="flexipage:availableForRecordHome" access="global">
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



