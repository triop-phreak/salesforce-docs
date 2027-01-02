---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5984daa35124d2ab29b7c6bad13d79e83783bc18cbba7a91bc99f8639afa0668
title: Flow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/lwc/components/lightning/flow/lightning-flow.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27035afb9ec19258c3859b631394a4d3ccdb518bcf72dcb9cf5e13112a744a37
products:
  - Salesforce Platform
---
# Flow

**`lightning-flow`**

Represents a flow interview.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


A `lightning-flow` component represents a screen flow interview in Lightning runtime. To use this component, [build a flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&type=5) with the Salesforce Flow Builder first.

To create a flow in your component, set the `lightning-flow` component's `flowApiName` attribute to the name of the flow that you want to use. The component includes navigation buttons (Back, Next, Pause, and Finish), for users to navigate within the flow.

This example creates and starts the Survey Customers flow.


```html
<template>
    <lightning-flow
        flow-api-name='Survey_customers'
    >
    </lightning-flow>
</template>
```


You can provide initial inputs for the interview by setting the `flowInputVariables` attribute to an array of input values.

This example creates and starts an interview by passing in initial values for the flow. It handles a change in the interview using the `onstatuschange` event handler.


```html
<template>
    <lightning-flow
        flow-api-name='Survey_customers'
        flow-input-variables={inputVariables}
        onstatuschange={handleStatusChange}
    >
    </lightning-flow>
</template>
```


```js
get inputVariables() {
    return [
        {
            name: 'OpportunityID',
            type: 'String',
            value: '<Opportunity.Id>'
        },
        {
            name: 'AccountID',
            type: 'String',
            value: '<Opportunity.AccountId>'
        }
    ];
}

handleStatusChange(event) {
    if (event.detail.status === 'FINISHED') {
        // set behavior after a finished flow interview
    }
}
```

## Usage Considerations

The `lightning-flow` component only supports active flows for the `flowApiName` attribute.

If you have custom Lightning Web Components or Aura components in your flow, then you won't be able to use `lightning-flow` on Experience Cloud sites that use Lightning Web Runtime.

The `onstatuschange` event returns these parameters.

| Parameter         | Type     | Description                                                                                                  |
| ----------------- | -------- | ------------------------------------------------------------------------------------------------------------ |
| `activeStages`    | Object[] | The current value of the `$Flow.ActiveStages` variable in the flow. Available in API version 42.0 and later. |
| `currentStage`    | Object   | The current value of the `$Flow.CurrentStage` variable in the flow. Available in API version 42.0 and later. |
| `flowTitle`       | String   | The flow’s label.                                                                                            |
| `helpText`        | String   | The help text for the current screen. Available in API version 42.0 and later.                               |
| `guid`            | String   | The interview’s GUID. Available in API version 42.0 and later.                                               |
| `outputVariables` | Object[] | The current values for the flow’s output variables.                                                          |
| `status`          | String   | The current status of the interview.                                                                         |

These are the valid `status` values for a flow interview.

- `STARTED`: The interview is started and ongoing.
- `PAUSED`: The interview is paused successfully.
- `FINISHED`: The interview for a flow with screens is finished.
- `FINISHED_SCREEN`: The interview for a flow without screens is finished.
- `ERROR`: Something went wrong and the interview failed.

## Customizing a Flow's Finish Behavior

By default, a finished flow without screens displays the message “Your flow finished.” A finished flow with screens returns users to the first screen for a new interview.

Change this behavior with the `flowFinishBehavior` attribute to manage whether a new interview should restart or only run once.

These are the valid `flowFinishBehavior` values.

- `NONE`: The flow only runs once.
- `RESTART`: The flow restarts once it has finished.

To customize what happens when the flow finishes, add an event handler for the `onstatuschange` action when the `status` value contains `FINISHED`.



**Specifications**



