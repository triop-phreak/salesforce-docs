---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 059af949aa761e63417451c4806da2ad9e47dce4f62f9cb3e05c893eacd2a07d
title: Create and Start a Flow in a Custom Lightning Web Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-embed-create-start.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-embed-create-start.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cdc8000134d97ed9c3adedede239ff4883df247296c0f9ab06b14f3e2deb26e
products:
  - Salesforce Platform
---
# Create and Start a Flow in a Custom Lightning Web Component

Create and start a screen flow from any Lightning web component to yours.

`lightning-flow` represents a flow interview in Lightning runtime. To create a flow in your component, set the `lightning-flow` component’s `flow-api-name` attribute to the API name of the flow that you want to use. To use this component, build a flow with the Salesforce Flow Builder first. The component includes the navigation buttons Back, Next, Pause, and Finish.

**note:** If your flow has custom Lightning web components or Aura components, then you can’t use `lightning-flow` on Experience Cloud sites that use Lightning Web Runtime.

## Example

This example creates and starts the Survey Customers flow.


```html
<!-- myComponent.html -->
<template>
  <lightning-flow flow-api-name="Survey_customers"> </lightning-flow>
</template>
```

You can provide initial inputs for the interview by setting the `flow-input-variables` attribute to an array of input values.

This example creates and starts an interview by passing in initial values for the flow. It handles a change in the interview using the `onstatuschange` event handler.


```html
<!-- myComponent.html -->
<template>
  <lightning-flow
    flow-api-name={flowName}
    flow-input-variables={inputVariables}
    onstatuschange={handleStatusChange}>
  </lightning-flow>
</template>
```

```javascript
// myComponent.js
import { LightningElement } from "lwc";

export default class MyComponent extends LightningElement {
  opportunityId;
  accountId;
  customerLocation;

  get flowName() {
    if (this.customerLocation === "USA") {
      flowname = "Survey_USA";
    } else {
      flowname = "Survey_General";
    }
  }

  get inputVariables() {
    return [
      {
        // Match with the input variable name declared in the flow.
        name: "OpportunityID",
        type: "String",
        // Initial value to send to the flow input.
        value: this.opportunityId,
      },
      {
        // Match with the input variable name declared in the flow.
        name: "AccountID",
        type: "String",
        // Initial value to send to the flow input.
        value: this.accountId,
      },
    ];
  }

  handleStatusChange(event) {
    if (event.detail.status === "FINISHED") {
      // set behavior after a finished flow interview.
    }
  }
}
```

## Usage Considerations

The `lightning-flow` component only supports active flows for the `flow-api-name` attribute.

The `onstatuschange` event returns these parameters.

If your flow has custom Lightning web components or Aura components, then you can’t use`lightning-flow` on Experience Cloud sites that use Lightning Web Runtime.

| Parameter       | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| activeStages    | Object[] | The current value of the **$Flow.ActiveStages** variable in the flow. Available in API version 42.0 and later.                                                                                                                                                                                                                                                                                                                                                                                    |
| currentStage    | Object   | The current value of **$Flow.CurrentStage** variable in the flow. Available in API version 42.0 and later.                                                                                                                                                                                                                                                                                                                                                                                        |
| flowTitle       | String   | The flow’s label.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| helpText        | String   | The help text for the current screen. Available in API version 42.0 and later.                                                                                                                                                                                                                                                                                                                                                                                                                    |
| guid            | String   | The interview’s GUID. Available in API version 42.0 and later.                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| outputVariables | Object[] | The current values for the flow’s output variables.                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| status          | String   | The status of the interview. Valid statuses for a flow interview are: <ul><li>`STARTED`: The interview successfully started.</li><li>`PAUSED`: The interview successfully paused.</li><li>`FINISHED`: The interview for a flow with screens finished.</li><li>`FINISHED_SCREEN:` The interview for a flow without screens finished, and the component displayed a default screen with this message: Your flow finished.</li><li>`ERROR`: Something went wrong and the interview failed.</li></ul> |

## Customizing a Flow’s Finish Behavior

Each flow component includes the navigation buttons Back, Next, Pause, and Finish, which navigate within the flow. By default, when the flow finishes, the component reloads the first screen for a new interview. To customize what happens when the flow finishes, add an event handler for the `onstatuschange` action when status is FINISHED.
