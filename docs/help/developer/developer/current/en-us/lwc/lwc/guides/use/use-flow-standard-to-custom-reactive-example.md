---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bece0bcb87ffff95755e202c9af83be8bd891d93e9f95da93ed485c477e33dfe
title: "Example: Standard Flow Component to Custom Lightning Web Component"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-standard-to-custom-reactive-example.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-standard-to-custom-reactive-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 433236cf4de5455dd197b446fe9cbb7bd2b9e13246b2b645247ac3d22450c558
products:
  - Salesforce Platform
---
# Example: Standard Flow Component to Custom Lightning Web Component

Make your custom component react to changes in a standard Flow component.

To create and add the `colorName` custom component into the Flow Builder:

1.  Add the Text component and custom component, `colorName` and provide the labels for each.
2.  In the colorName’s property, select the `Text` component as a source for the Name of Color field.

Any changes made to the Text input are automatically reflected in the color public field inside of the custom Lightning web component, `colorName`. For example, entering magenta into the Text input results in the LWC displaying the color name styled with the same color, magenta.


```html
<!-- colorName.html -->
<template>
  <p>
    Color name has the same color :
    <span style={colorStyle}>{color}</span>
  </p>
</template>
```

```javascript
// colorName.js
import { LightningElement, api } from "lwc";

export default class colorName extends LightningElement {
  @api color;

  get colorStyle() {
    return "color:" + this.color;
  }
}
```

```xml
// colorName.js-meta.xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
 <apiVersion>52.0</apiVersion>
 <isExposed>true</isExposed>
 <masterLabel>Color Name</masterLabel>
 <description>Reactive Color Name</description>
 <targets>
     <target>lightning__FlowScreen</target>
 </targets>
<targetConfigs>
      <targetConfig targets="lightning__FlowScreen">
          <property name="color" label="Name of Color" type="String" />
      </targetConfig>
</targetConfigs>
</LightningComponentBundle>
```
