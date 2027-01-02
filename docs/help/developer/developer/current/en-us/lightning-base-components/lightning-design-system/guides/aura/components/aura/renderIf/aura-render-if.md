---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f3d1c7df6d4bc493c408446ea4067978e1d014ac1ab6ade2064559ebb598f37
title: Render If (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/aura/renderIf/aura-render-if.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-render-if.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c36a253d3af6864d89982aa30b4325a367cbd726e8bfbf194513c36cfb29017
products:
  - Salesforce Platform
---
# Render If (Deprecated)

**`aura:renderIf`**

Conditionally renders the contents provided in its body if `isTrue` evaluates to true. Use the `else` attribute to render an alternative when `isTrue` evaluates to false.

This event is deprecated. Use `aura:if` instead.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


The expression in `isTrue` is re-evaluated every time any value used in the expression changes. When the results of the expression change, it triggers a re-rendering of the component. Use `aura:renderIf` if you expect to show the components for both the true and false states, and it would require a server round trip to instantiate the components that aren't initially rendered. Switching condition unrenders current branch and renders the other. Otherwise, use `aura:if` instead if you want to instantiate the components in either its body or the else attribute, but not both.

```xml
<aura:component>
  <aura:renderIf isTrue="{!v.truthy}">
    True
    <aura:set attribute="else">
      False
    </aura:set>
  </aura:renderIf>
</aura:component>
```



**Specifications**



