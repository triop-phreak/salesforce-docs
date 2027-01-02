---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f21635f8284e7665cb0bc2d7603ce1bda49352a982adaa5e4f28d65052c3a117
title: Flow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/flow/aura-flow.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d3dea955f8a45155f19b0b2cd0806df4a5b6bbc8f0ecdc478c4b91f149d47c0
products:
  - Salesforce Platform
---
# Flow

**`lightning:flow`**

Represents a flow interview in Lightning runtime. This component requires API version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-flow`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-flow.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


A `lightning:flow` component represents a screen flow interview in Lightning runtime.

Specify which flow to render with the `name` attribute. If it’s appropriate for your flow, initialize the flow’s input variables with the `inputVariables` attribute.

This example renders the Survey Customers flow (from the [Create a Satisfaction Survey](https://trailhead.salesforce.com/en/projects/flow_satisfaction) Trailhead project).

```html
<aura:component>
  <aura:handler name="init" value="{!this}" action="{!c.init}" />
  <lightning:flow aura:id="flowData" />
</aura:component>
```

In your client-side controller, identify which flow to start.

```javascript
({
  init: function (cmp) {
    var flow = cmp.find("flowData");
    flow.startFlow("Survey_customers");
  },
});
```

This example creates and starts a screen flow by passing in initial values for the flow. It handles a change in the interview status using the `onstatuschange` event handler.

```html
<aura:component>
  <lightning:flow aura:id="flow" onstatuschange="{!c.statusChange}" />
</aura:component>
```

The client-side controller initializes input variables for the flow interview.

```javascript
({
  init: function (cmp) {
    var flow = cmp.find("flow");
    var inputVariables = [
      {
        name: "OpportunityID",
        type: "String",
        value: "<Opportunity.Id>",
      },
      {
        name: "AccountID",
        type: "String",
        value: "<Opportunity.AccountId>",
      },
    ];
    flow.startFlow("Calculate_discounts", inputVariables);
  },

  statusChange: function (cmp, event) {
    if (event.getParam("status") === "FINISHED") {
      //Do something
    }
  },
});
```

## Usage Considerations

The referenced flow must be active.

The `onstatuschange` action returns these parameters.

| Parameter       | Type     | Description                                                                                                  |
| --------------- | -------- | ------------------------------------------------------------------------------------------------------------ |
| activeStages    | Object[] | The current value of the `$Flow.ActiveStages` variable in the flow. Available in API version 42.0 and later. |
| currentStage    | Object   | The current value of `$Flow.CurrentStage` variable in the flow. Available in API version 42.0 and later.     |
| flowTitle       | String   | The flow’s label.                                                                                            |
| helpText        | String   | The help text for the current screen. Available in API version 42.0 and later.                               |
| guid            | String   | The interview’s GUID. Available in API version 42.0 and later.                                               |
| outputVariables | Object[] | The current values for the flow’s output variables.                                                          |
| status          | String   | The current status of the interview. Valid statuses for a flow interview are:                                |

- `STARTED`: the interview successfully started.
- `PAUSED`: the interview was successfully paused.
- `FINISHED`: the interview for a flow with screens finished.
- `FINISHED_SCREEN`: the interview for a flow without screens finished, and the component displayed a default screen with this message: “Your flow finished”
- `ERROR`: something went wrong and the interview has failed.

|

## Customizing a Flow’s Finish Behavior

Each flow component includes navigation buttons (Back, Next, Pause, and Finish), which navigate within the flow. By default, when the flow finishes, the component reloads the first screen for a new interview. To customize what happens when the flow finishes, add an event handler for the `onstatuschange` action when status contains FINISHED. For an example, see [Control a Flow’s Finish Behavior in a Lightning Component](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_using_flow_onfinish.htm).

For more information, see [Working with the Flow Lightning Component](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_using_flow.htm).



**Specifications**



