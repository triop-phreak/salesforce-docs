---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70dff6fcb0de575210ef8b32a4c28d3947105b0ed798cf44369d50d21be5323c
title: Display Flow Stages by Wrapping a Progress Indicator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/components/components-using-flow-stages-wrapper.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-flow-stages-wrapper.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5126274621a14f57c83fffae06d2be59895ee65f9588126d1ab4061919290de3
products:
  - Salesforce Platform
---

# Display Flow Stages by Wrapping a Progress Indicator

If you’re tracking stages in your flow, display them at runtime by creating a custom component that wraps a progress indicator with the `lightning:flow` component. Use the progress indicator to display the flow’s active stages and current stage, and use the `lightning:flow` component to display the flow’s screens. To pass the flow’s active stages and current stage to the progress indicator, use the `lightning:flow` component's `onstatuschange` action.

This `c:flowStages_global` component uses `lightning:progressindicator` to display the flow’s stages and `lightning:flow` to display the flow.

**note:** This example only applies to flows that have active stages.

![A component that displays a flow's stages above the flow.](https://developer.salesforce.com/media/aura-platform/flow_stages_global.png)

## c:flowStages_global Component

```nolang
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
   <aura:attribute name="currentStage" type="Object"/>
   <aura:attribute name="activeStages" type="Object[]"/>
   <!-- Get flow name from the Lightning App Builder -->
   <aura:attribute name="flowName" type="String"/>

   <aura:handler name="init" value="{!this}" action="{!c.init}"/>
   <article class="slds-card">
      <lightning:progressIndicator aura:id="progressIndicator"
         currentStep="{!v.currentStage.name}" type="path"/>
        <lightning:flow aura:id="flow" onstatuschange="{!c.statusChange}"/>
   </article>
</aura:component>
```

## c:flowStages_global Design

The design resource includes the `flowName` attribute, so you can specify which flow to start from Lightning App Builder.

```nolang
<design:component>
   <design:attribute name="flowName" label="Flow Name"/>
</design:component>
```

## c:flowStages_global Style

```nolang
.THIS .slds-path__nav { margin-right: 0; }
.THIS .slds-path__item:only-child { border-radius: 15rem; }
```

## c:flowStages_global Controller

The controller uses the `flowName` attribute to determine which flow to start.

Each time a new screen loads, the `onstatuschange` action fires, giving the controller access to a handful of parameters about the flow. The `currentStage` and `activeStages` parameters return the labels and names of the relevant stages.

When `onstatuschange` fires in this component, it calls the controller's `statusChange` method. That method passes the flow's `currentStage` and `activeStages` parameters into the component's attributes. For each item in the `activeStages` attribute, the method adds a `lightning:progressStep` component to the component markup.

```javascript
({
  init: function (component, event, helper) {
    var flow = component.find("flow");
    flow.startFlow(component.get("v.flowName"));
  },

  // When each screen loads ...
  statusChange: function (component, event, helper) {
    // don't do anything if the flow doesn't have active stages
    if (!event.getParam("currentStage") || !event.getParam("activeStages")) {
      return;
    }
    // Pass $Flow.ActiveStages into the activeStages attribute
    // and $Flow.CurrentStage into the currentStage attribute
    component.set("v.currentStage", event.getParam("currentStage"));
    component.set("v.activeStages", event.getParam("activeStages"));

    var progressIndicator = component.find("progressIndicator");
    var body = [];

    for (let stage of component.get("v.activeStages")) {
      // For each stage in activeStages...
      $A.createComponent(
        "lightning:progressStep",
        {
          // Create a progress step where label is the
          // stage label and value is the stage name
          "aura:id": "step_" + stage.name,
          label: stage.label,
          value: stage.name,
        },
        function (newProgressStep, status, errorMessage) {
          //Add the new step to the progress array
          if (status === "SUCCESS") {
            body.push(newProgressStep);
          } else if (status === "INCOMPLETE") {
            // Show offline error
            console.log("No response from server or client is offline.");
          } else if (status === "ERROR") {
            // Show error message
            console.log("Error: " + errorMessage);
          }
        },
      );
    }
    progressIndicator.set("v.body", body);
  },
});
```

**See Also**

- [_Salesforce Help:_ Show Users Progress Through a Flow with Stages](https://help.salesforce.com/articleView?id=flow_build_stages.htm)
- [Display Flow Stages with an Aura Component](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-flow-stages.md)

- [_Aura Component Reference_: Progress Indicator](https://developer.salesforce.com/docs/component-library/bundle/lightning:progressIndicator/documentation)

- [_Component Library_: lightning:flow Component](https://developer.salesforce.com/docs/component-library/bundle/lightning:flow/documentation)
