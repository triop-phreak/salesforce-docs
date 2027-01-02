---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9e39664c1fccf6a0f36cf232edbae86621942ad14c13f580e6a561cc0d9cd28
title: Available For Forecasting Page
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/availableForForecastingPage/aura-available-for-forecasting-page.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-available-for-forecasting-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99ae4c5f3d6a3492ce7f6e332283677c3fbdabb8f2a49c1397a784055baeac18
products:
  - Salesforce Platform
---
# Available For Forecasting Page

**`lightning:availableForForecastingPage`**

Enables a component to be used in a Lightning Forecasting page.

**For Use In**

Lightning Experience


**Develop**


Use the `lightning:availableForForecastingPage` interface to make your component available for Lightning Forecasting pages only.

This example creates a "Hello World" component that's available only for Lightning Forecasting pages.

```
<aura:component implements="lightning:availableForForecastingPage" access="global">
    <aura:attribute name="greeting" type="String" default="Hello" access="global" />
    <aura:attribute name="subject" type="String" default="World" access="global" />

    <div style="box">
      <span class="greeting">{!v.greeting}</span>, {!v.subject}!
    </div>
</aura:component>
```

For more information, see [Configure Components for Lightning Pages and the Lightning App Builder](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_config_for_app_builder.htm) in the Lightning Aura Components Developer Guide.



**Specifications**

![No specifications to show](https://developer.salesforce.com/media/no-specs.png)


