---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 903e3653d51e7d5d452e0ecd03ba9591e2ccb22e8e799bd53669825ed0e2c4a0
title: Display Flow Stages in a Flow Screen Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-screen-stages.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-screen-stages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a82cdeef826d881be2cdc3dfb45adbb140239a0649268cdbcdee1cbd43403e8c
products:
  - Salesforce Platform
---
# Display Flow Stages in a Flow Screen Component

To create a fully custom visual design for your flow's progress indicator, or to maintain an existing custom stages component, you can build a screen component that renders stages by wiring it to the `$Flow.ActiveStages` and `$Flow.CurrentStage` global variables in Flow Builder.

To show stages in a standard path or steps style, use the built-in progress indicator instead. No custom component required. See [Showing Users Their Progress in a Screen Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build_stages.htm&type=5).

## How Flow Stages Work

You can define stages as resources with Flow Builder. Each stage has a label, an API name, and an order. Stages can be active by default, meaning they appear in `$Flow.ActiveStages` when a flow interview starts. You control which stage is current by updating `$Flow.CurrentStage` with assignment elements between screens.

Your screen component receives two values:

- `stages` — the list of active stage labels, sourced from `$Flow.ActiveStages` as a `String[]`
- `currentStage` — the label of the current stage, sourced from `$Flow.CurrentStage` as a `String`

## Create the Screen Component

The component declares `stages` and `currentStage` as `@api` properties and registers them in the component's configuration file so Flow Builder can wire them to flow variables.

### JavaScript

```javascript
// flowStages.js
import { LightningElement, api } from "lwc";

export default class FlowStages extends LightningElement {
  @api stages = [];
  @api currentStage;
}
```

### HTML Template


```html
<!-- flowStages.html -->
<template>
  <lightning-progress-indicator current-step={currentStage} type="path">
    <template for:each={stages} for:item="stage">
      <lightning-progress-step key={stage} label={stage} value={stage}>
      </lightning-progress-step>
    </template>
  </lightning-progress-indicator>
</template>
```

### Configuration File

```xml
<!-- flowStages.js-meta.xml -->
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>68.0</apiVersion>
  <isExposed>true</isExposed>
  <targets>
    <target>lightning__FlowScreen</target>
  </targets>
  <targetConfigs>
    <targetConfig targets="lightning__FlowScreen">
      <property name="stages" type="String[]" />
      <property name="currentStage" type="String" />
    </targetConfig>
  </targetConfigs>
</LightningComponentBundle>
```

## Add the Component to Your Flow Screens in Flow Builder

1. Open your screen flow in Flow Builder.
2. Define your stages as flow resources. In the Manager panel, click **New Resource**, select **Stage**, and enter a label and order for each stage. To include a stage in `$Flow.ActiveStages` at the start of the flow interview, select **Active by default**.
3. On each screen element that should show the progress indicator, add the custom stages component.
4. For the **Stages** property, enter `{!$Flow.ActiveStages}`. For the **Current Stage** property, enter `{!$Flow.CurrentStage}`. In the **Advanced** section, select **Manually Assign Variables**.
5. Between each pair of screen elements, add an assignment element that sets `$Flow.CurrentStage` to the label of the next stage.

**See Also**

- [Configure a Component for Flow Screens](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-flow-screens.md)
- [Control Navigation in Flow Screen Components](https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-screen-navigate.md)
- [Runtime Considerations for Flow Screen Components](https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-runtime-considerations.md)
- [Component Reference: lightning-progress-indicator](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-progress-indicator)
