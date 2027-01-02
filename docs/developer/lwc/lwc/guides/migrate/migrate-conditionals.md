---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a12cd934f3eecabfd7f98f0507b81a7c55791930d61bec7f7bfc52a171ea97d
title: Migrate Conditionals
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/migrate/migrate-conditionals.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/migrate-conditionals.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93cddeb0381c5d00c5aaa848bfe1011011fa97ef0d53adc278630be5fddd6717
products:
  - Salesforce Platform
---
# Migrate Conditionals

Migrate `<aura:if>` tags in an Aura component to `lwc:if`, `lwc:elseif`, and `lwc:else` in a Lightning web component.

Here’s the syntax in an Aura component.

```html
<aura:if isTrue="{!v.something}">
  <div>Conditional Code</div>
  <aura:set attribute="else">
    <div>Conditional Code</div>
  </aura:set>
</aura:if>
```

Here’s the syntax in a Lightning web component.


```html
<template>
  <div lwc:if={something}>Conditional Code</div>
  <div lwc:elseif={something}>Conditional Code</div>
</template>
```

```javascript
import { LightningElement } from "lwc";
export default class MyComponentName extends LightningElement {
  something = true;
}
```

**See Also**

- [Render DOM Elements Conditionally](https://developer.salesforce.com/docs/platform/lwc/create/create-conditional.md)
