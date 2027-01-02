---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2847b84afd6531bb04d9cc1bdd9c2e6654b902411e65dc4b61c17fdf3fd87b54
title: Route Link
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/forceCommunity/routeLink/forceCommunity-route-link.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/forceCommunity-route-link.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d441af501c0c8d987a9de18d0ec126ec13b2d3e334243c75a9f499f4be31a0b0
products:
  - Salesforce Platform
---
# Route Link

**`forceCommunity:routeLink`**

Sets an HTML anchor tag with an href attribute that’s automatically generated from the provided record ID. Use `forceCommunity:routeLink` to improve SEO link equity in template-based communities.

**For Use In**

Experience Builder Sites


**Develop**


Because the `href` attribute is automatically generated from the provided record ID, `forceCommunity:routeLink` is only suitable for creating internal links to recordId-based pages in your Experience Builder site, such as the Article Detail or the Case Detail pages.

Internal links help establish an SEO-friendly site hierarchy and spread link equity (or link juice) to your Experience Builder site’s pages.

Here's an example of a `forceCommunity:routeLink` component.

```xml
<aura:component implements="forceCommunity:availableForAllPageTypes">
    <aura:attribute name="recordId" type="String" default="500xx000000YkvU" />
    <aura:attribute name="routeInput" type="Map"/>
    <aura:handler name="init" value="{!this}" action="{!c.doInit}"/>
    <forceCommunity:routeLink id="myCaseId" class="caseClass" title="My Case Tooltip" label="My Case Link Text" routeInput="{!v.routeInput}" onClick="{!c.onClick}"/>
</aura:component>
```

To create the link, the client-side controller sets the record ID on the `routeInput` attribute during initialization. Clicking the link enables you to navigate to the record page.

```javascript
({
  doInit: function (component, event, helper) {
    component.set("v.routeInput", { recordId: component.get("v.recordId") });
  },

  onClick: function (component, event, helper) {
    var navEvt = $A.get("e.force:navigateToSObject");
    navEvt.setParams({
      recordId: component.get("v.recordId"),
    });
    navEvt.fire();
  },
});
```

The previous example renders the following anchor tag:

```xml
<a
  class="caseClass"
  href="/myCommunity/s/case/500xx000000YkvU/mycase"
  id="myCaseId"
  title="My Case Tooltip"
>
   My Case Link Text
</a>
```



**Specifications**



