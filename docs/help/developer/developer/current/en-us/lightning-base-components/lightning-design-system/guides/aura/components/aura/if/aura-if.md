---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95dcf7c66618ead8aa395df6ed9e219f711fc2f515d13005b6f7ad95864301d5
title: If
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/aura/if/aura-if.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-if.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1991b85d25fdcbddb6353f0055f65faa015c92f0f36c26900f11616a398b19c9
products:
  - Salesforce Platform
---
# If

**`aura:if`**

Conditionally instantiates and renders either the body or the components in the `else` attribute.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


`aura:if` evaluates the `isTrue` expression on the server and instantiates components in either its `body` or `else` attribute. Only one branch is created and rendered. Switching condition unrenders and destroys the current branch and generates the other.

```xml
<aura:component>
  <aura:if isTrue="{!v.truthy}">
    True
    <aura:set attribute="else">
      False
    </aura:set>
  </aura:if>
</aura:component>
```



**Specifications**



