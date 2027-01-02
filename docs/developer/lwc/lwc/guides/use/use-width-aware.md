---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b71c813aa72af2996ec1972c05b25c109a91d9da5f44b7b9e240aeccef4f6a29
title: Make a Component Width-Aware
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-width-aware.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-width-aware.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d74c4269f610fda500c02595d21d342be779b292e56c98d3d8c0d7483db0108
products:
  - Salesforce Platform
---
# Make a Component Width-Aware

When you add a component to a region on a page in the Lightning App Builder, use `@api flexipageRegionWidth` to pass the region’s width to the component. Then with some strategic CSS, you can tell the component to render in different ways in different regions at run time.

For example, the List View component renders differently in a large region than in a small region because it’s a width-aware component.

![List view in large and small regions](https://developer.salesforce.com/media/lab_width_aware_comps.png)

In the component’s JavaScript class, use the `@api` decorator to create a public `flexipageRegionWidth` property. This property receives the width value of the region that the component resides in on the page.

```javascript
// testClass.js
import { LightningElement, api } from "lwc";

export default class TestClass extends LightningElement {
  @api flexipageRegionWidth;
}
```

Use the `flexipageRegionWidth` property in the HTML template. When the value of `flexipageRegionWidth` changes, the component rerenders.


```html
<!-- testClass.html -->
<template>
  <div class={flexipageRegionWidth}>...</div>
</template>
```

Use CSS to define the component’s behavior when it renders in different region widths. Valid CSS class values are `SMALL`, `MEDIUM`, and `LARGE`. This sample CSS snippet tells the component to render with a red background when it’s in a large region. It renders with a blue background when it’s in a small region.

```css
/* testClass.css */

div.LARGE {
  background: red;
  ...;
}
div.SMALL {
  background: blue;
  ...;
}
```
