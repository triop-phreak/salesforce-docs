---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4a23750f9797dba3c33c7e6b75921b0932a46fa471a3e8dac73435559aa33c3
title: Migrate Iterations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/migrate/migrate-iterations.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/migrate-iterations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec5071a51986e7e2a0329bdfa0a71e9584dd131f53059ee3de31ee640d923c9a
products:
  - Salesforce Platform
---
# Migrate Iterations

Migrate `<aura:iteration>` tags in an Aura component to `for:each` in a Lightning web component.

Here’s the Aura syntax.

```html
<aura:iteration items="{!v.items}" itemVar="item"> {!item} </aura:iteration>
```

Here’s the Lightning web component syntax.


```html
<template for:each={items} for:item="item">
  <p key={item.id}>{item}</p>
</template>
```

Note that you must use a `key` to assign a unique value to each item in the list. See [Render Lists](https://developer.salesforce.com/docs/platform/lwc/create/create-lists.md).

You can’t initialize list options in a Lightning web component template like you can in Aura component markup. You must initialize list options in JavaScript. See the [`lightning-dual-listbox`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-dual-listbox) component for an example.
