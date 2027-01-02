---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e34e8c7b789ded83db666ce010f74318213381c6b7ad0e2729f33931a33d742
title: "Example: Custom Lightning Web Component to Standard Flow Component"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-custom-to-standard-reactive-example.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-custom-to-standard-reactive-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9dd9602c0a92ec80ee93594ac803ecf3df9dc764f4f9b01e673492628e3e8796
products:
  - Salesforce Platform
---
# Example: Custom Lightning Web Component to Standard Flow Component

Make your custom text component react to a standard Flow component.

1.  Create a public field with the `@api` decorator as referenced in `customText.js` example.
2.  Add the target configuration in the `.js-meta.xml` file with the appropriate type as referenced in the `customText.js-meta.xml` example.
3.  Add an input field attached with an event handler to store the user input.
4.  In the event handler, fire a `FlowAttributeChange` event defined in the [`flow-support` component](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-flow-support). The `FlowAttributeChange` event name must match the name of the public field in order for reactivity to work. Due to the nature of the Flow Runtime, the setter method is called after the `FlowAttributeChange` event is fired and it is invoked when reactivity leads to a change to the public field.
5.  After you create the custom component, add the component to the Flow builder with a label.
6.  To make the Text component react to the custom component, configure the default value’s source on the Text component to the custom component’s public property.


```html
<!-- customText.html -->
<template>
  <lightning-input type="text" label="This is custom text" onchange={handleInputChange}>
  </lightning-input>
</template>
```

```javascript
// customText.js
import { LightningElement, api, track } from "lwc";
import { FlowAttributeChangeEvent } from "lightning/flowSupport";

export default class customText extends LightningElement {
  @track _input;

  @api
  set customTextValue(input) {
    if (input) {
      this._input = input;
    }
  }
  get customTextValue() {
    return this._input;
  }

  handleInputChange(event) {
    const attributeChangeEvent = new FlowAttributeChangeEvent(
      "customTextValue",
      event.target.value,
    );
    this.dispatchEvent(attributeChangeEvent);
  }
}
```

```xml
// customText.js-meta.xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
 <apiVersion>52.0</apiVersion>
 <isExposed>true</isExposed>
 <masterLabel>Custom Text</masterLabel>
 <description>Custom Text Example</description>
 <targets>
     <target>lightning__FlowScreen</target>
 </targets>
<targetConfigs>
      <targetConfig targets="lightning__FlowScreen">
          <property name="customTextValue" label="Custom Text Value" type="String" />
      </targetConfig>
</targetConfigs>
</LightningComponentBundle>
```

**See Also**

- [Runtime Considerations for Flow Screen Components](https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-runtime-considerations.md)
