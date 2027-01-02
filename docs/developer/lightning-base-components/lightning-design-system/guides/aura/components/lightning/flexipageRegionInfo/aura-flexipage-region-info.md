---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52b5161de4c3ebc873c3f813f2e62c21aabd15ac0259232e92cc8212f9b13ee9
title: Flexipage Region Info
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/flexipageRegionInfo/aura-flexipage-region-info.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-flexipage-region-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06dcc41235d391f537872a929bee932b6ad8d1e5f4b74f918d565656261fa82d
products:
  - Salesforce Platform
---
# Flexipage Region Info

**`lightning:flexipageRegionInfo`**

Provides Lightning page region information to the component that contains it.

**For Use In**

Lightning Experience, Salesforce Mobile App


**Develop**


The `lightning:flexipageRegionInfo` component provides Lightning page region information to the component that contains it. It passes the width of the region that the component is dropped into in the Lightning App Builder. For more information, see [Make Your Lightning Page Components Width Aware With `lightning:flexipageRegionInfo`](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_config_for_app_builder_width_aware.htm).

```html
<aura:component implements="flexipage:availableForAllPageTypes">
  <aura:attribute name="width" type="String" description=" width of parent region" />
  <lightning:flexipageRegionInfo width="{!v.width}" />
  <div id="MyCustomComponent" class="{! v.width}">
    <!-- Your component here -->
  </div>
</aura:component>
```



**Specifications**



