---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2284a9fa81965e7596ae284d4fb891fb7b070648758f6ca7b79cb709df2e949
title: Migrate Initializers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/migrate/migrate-initializers.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/migrate-initializers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31cdd59ece611f20265866e3dab04eedeaf0b1821f70def30610249d3f5fe45a
products:
  - Salesforce Platform
---
# Migrate Initializers

Replace an `init` event handler in an Aura component with the standard JavaScript `connectedCallback()` method in a Lightning web component.

We use the `init` event in an Aura component to initialize a component after component construction but before rendering.

```javascript
<aura:handler name="init" value="{!this}" action="{!c.doInit}" />
```

The `doInit` function in the component's controller performs any necessary initialization.

```javascript
({
  doInit: function (cmp) {
    // initialize component
  },
});
```

In a Lightning web component, use `connectedCallback()` instead in the component's JavaScript file.

```javascript
// mySampleInit.js
import { LightningElement } from "lwc";
export default class MySampleInit extends LightningElement {
  connectedCallback() {
    // initialize component
  }
}
```

**See Also**

- [Run Code When a Component Is Inserted or Removed from the DOM](https://developer.salesforce.com/docs/platform/lwc/create/create-lifecycle-hooks-dom.md)
