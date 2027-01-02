---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fc30101923e81a296fa3a30e6436006292e0fcbb54c34f391285006b510c57d
title: Get Values from Flow Output Variables
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-embed-output-variables-example.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-embed-output-variables-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb1cf5341debcc532b4622fc25dbd36cb1cdbac6e81187e70b16c6fe37b0ebd8
products:
  - Salesforce Platform
---
# Get Values from Flow Output Variables

When you embed a flow in a `lightning-flow` component, you can show or reference the flow’s variable values.

To use this component, build a flow with the Salesforce Flow Builder first. The component includes the navigation buttons Back, Next, Pause, and Finish.

**note:** If your flow has custom Lightning web components or Aura components, then you can’t use `lightning-flow` on Experience Cloud sites that use Lightning Web Runtime.

## Use the `onstatuschange` Event Handler

To get values from the flow's output variables, use the `onstatuschange` event handler. Output variables are returned as an array. The variable must allow output access. If you reference a variable that doesn’t allow output access, attempts to get the variable are ignored.

## Example: Display Output Variables from Flow

This example takes the flow's output variables for `accountName` and `numberOfEmployees` and displays them in the template.


```html
<!-- myComponent.html -->
<template>
  <p>{accountName}</p>
  <p>{numberOfEmployees}</p>
  <lightning-flow flow-api-name="myFlow" onstatuschange={handleStatusChange}> </lightning-flow>
</template>
```

```javascript
// myComponent.js
import { LightningElement, track, wire } from "lwc";

export default class MyComponent extends LightningElement {
  accountName;
  numberOfEmployees;

  handleStatusChange(event) {
    if (event.detail.status === "FINISHED") {
      const outputVariables = event.detail.outputVariables;
      for (let i = 0; i < outputVariables.length; i++) {
        const outputVar = outputVariables[i];
        if (outputVar.name == "accountName") {
          this.accountName = outputVar.value;
        } else {
          this.numberOfEmployees = outputVar.value;
        }
      }
    }
  }
}
```
