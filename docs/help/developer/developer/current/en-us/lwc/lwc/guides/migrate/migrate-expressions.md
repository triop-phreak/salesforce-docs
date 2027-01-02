---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba5c9bf925ffb614b9b6b0a2c21aa4360ceadf9ac1812a2b5ce79018c2bf261a
title: Migrate Expressions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/migrate/migrate-expressions.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/migrate-expressions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d06dc6cc2392c433ea2dbf13994bda20937fd870fdd438be7069b5d0ce855316
products:
  - Salesforce Platform
---
# Migrate Expressions

Migrate expressions from markup in an Aura component to JavaScript in a Lightning web component.

Here’s the syntax in an Aura component.

```html
<aura:if isTrue="{! (!v.something ? v.optionA : v.optionB) }">
  <div>Conditional Code</div>
</aura:if>
```

In a Lightning web component, use `lwc:if` and move the expression into JavaScript. Now the code can be unit tested, which is a very, very good thing. Here’s the HTML file.


```html
<template>
  <div lwc:if={condition}>Conditional Code</div>
</template>
```

**tip:** Dynamic content in a Lightning web component's HTML file doesn't have quotes around the getter reference and there's no exclamation point or value provider (`v.`) syntax. Don't use the expression syntax from Aura components even though your fingers might be used to typing it!

Here’s an expression in an Aura component.

```xml
<aura:if isTrue="{!v.condition}">
```

Here’s similar HTML in a Lightning web component.


```html
<div lwc:if={condition}>Conditional Code</div>
```

Here’s the JavaScript file.

```javascript
import { LightningElement } from "lwc";
export default class MyComponentName {
  get condition() {
    return something ? true : false;
  }
}
```

**See Also**

- [Data Binding in a Template](https://developer.salesforce.com/docs/platform/lwc/js-props/js-props-getter.md)
