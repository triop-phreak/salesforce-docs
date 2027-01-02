---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c118d52665b320432c070932d05dc47334562060ef5ab154aced1476221e27e
title: Utility Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/utilityItem/aura-utility-item.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-utility-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0422efd4c15eca0e15256d125818c96eaee98e239eee3ef82ab8865cc0c45a8f
products:
  - Salesforce Platform
---
# Utility Item

**`lightning:utilityItem`**

Enables a component to be included in the utility bar.

For Aura components only. For LWC development, use [`lightning/platformUtilityBarApi`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-platform-utility-bar-api.html).

**For Use In**

Lightning Experience


**Develop**


Implement the `lightning:utilityItem` interface to allow a component to be included in the utility bar.

Components that implement this interface are added to the app through the Select Utility Items milestone in Setup.

The provided supportsPopOut attribute can be set to false in implementing components in order to disable pop-out functionality for those components if desired.

The following example demonstrates implementing this interface and opting the component out of pop-out functionality

```html
<aura:component implements="lightning:utilityItem">
  <aura:attribute name="supportsPopOut" type="Boolean" default="false" />
</aura:component>
```



**Specifications**

![No specifications to show](https://developer.salesforce.com/media/no-specs.png)


