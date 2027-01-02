---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b33d0bd3653081073b5aca4c118ab910586998aa04ed79db48a0df219cef4d9
title: Control What Happens When a Flow Interview Finishes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-embed-control-finish-example.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-embed-control-finish-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43344efbf52a0455f77850abf63ead3b9ae57ea25128fde4bba2f2701ba7a06c
products:
  - Salesforce Platform
---
# Control What Happens When a Flow Interview Finishes

By embedding a flow in a custom `lightning-flow` component, you can shape what happens when the flow finishes.

To use this component, build a flow with the Salesforce Flow Builder first. The component includes the navigation buttons Back, Next, Pause, and Finish.

**note:** If your flow has custom Lightning web components or Aura components, then you can’t use `lightning-flow` on Experience Cloud sites that use Lightning Web Runtime.

## Embed a Flow using `lightning-flow`

By default, when a flow user clicks Finish, a new interview starts and the user sees the first screen of the flow again. By embedding a flow in a custom `lightning-flow` component, you can shape what happens when the flow finishes by using the `onstatuschange` event handler.

- To redirect to another page, use the [Navigation service](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate.md).
- To control what happens when an auto-launched flow finishes, check for the FINISHED_SCREEN status.


```html
<!-- myComponent.html -->
<template>
  <lightning-flow flow-api-name="myFlow" onstatuschange={handleStatusChange}> </lightning-flow>
</template>
```

```javascript
// myComponent.js
handleStatusChange(event) {
    if(event.detail.status === 'FINISHED') {
        // Redirect to another page in Salesforce., or
        // Redirect to a page outside of Salesforce., or
        // Show a toast, or something else
    }
}
```

## Example: Navigate to a Record When the Flow Finishes

This example redirects the user to a case created in the flow by using the `lightning/navigation` `NavigationMixin.Navigate` **method**.

```javascript
// myComponent.js
import { LightningElement } from "lwc";
import { NavigationMixin } from "lightning/navigation";

export default class MyComponent extends NavigationMixin(LightningElement) {
  navigateToRecord(recordId) {
    this[NavigationMixin.Navigate]({
      type: "standard__recordPage",
      attributes: {
        recordId,
        actionName: "view",
      },
    });
  }

  handleStatusChange(event) {
    if (event.detail.status === "FINISHED") {
      const outputVariables = event.detail.outputVariables;
      for (let i = 0; i < outputVariables.length; i++) {
        const outputVar = outputVariables[i];
        if (outputVar.name === "redirect") {
          this.navigateToRecord(outputVar.value);
        }
      }
    }
  }
}
```

For more information, see [Navigation](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-navigation).
