---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00b4df5d5941c16e7e7f72db876dc5718c1e8e324aaac4475f85bdc44a0e168f
title: Progress Step (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/progressStep/aura-progress-step.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-progress-step.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 325a3dbca444b720b95d150651c65ee1514b33366d35d099dc6b253c4c288d43
products:
  - Salesforce Platform
---
# Progress Step (Beta)

**`lightning:progressStep`**

Defines a step in `lightning:progressIndicator`. This component is available in version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-progress-indicator`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-progress-indicator.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Develop**


**note:** `lightning:progressStep` is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

A `lightning:progressStep` component specifies a step inside the [`lightning:progressIndicator`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-progress-indicator.html) component. Specify the `label` attribute to define the text displayed for the name and tooltip for the step. Specify the `value` attribute to set the value used to reference the step.

To specify the current step, the `currentStep` attribute on `lightning:progressIndicator` must match one of the `value` attributes on a `lightning:progressStep` component.

```html
<aura:component>
  <lightning:progressIndicator currentStep="step2">
    <lightning:progressStep label="Step One" value="step1" />
    <lightning:progressStep label="Step Two" value="step2" />
    <lightning:progressStep label="Step Three" value="step3" />
  </lightning:progressIndicator>
</aura:component>
```

If the progress indicator type is not specified or is set to `base`, the `label` text is displayed in a tooltip when you hover over the step. If the progress indicator type is `path`, the label is displayed on hover if the step is completed or on the step itself if it's a current or incomplete step.

This example creates a path showing the current step at "Step Two". "Step One" is marked completed and "Step Three" is not yet completed.

```html
<aura:component>
  <lightning:progressIndicator type="path" currentStep="step2">
    <lightning:progressStep label="Step One" value="step1" />
    <lightning:progressStep label="Step Two" value="step2" />
    <lightning:progressStep label="Step Three" value="step3" />
  </lightning:progressIndicator>
</aura:component>
```

For `base` type progress indicators, the `lightning:progressStep` components fire events during user interactions with the steps. Each event returns the index of the step.

This example shows how to get the index of the step that released focus, using the `onstepblur` event handler.

```html
<aura:component>
  <lightning:progressIndicator currentStep="step2">
    <lightning:progressStep label="Step One" value="step1" onstepblur="{!c.handleStepBlur}" />
    <lightning:progressStep label="Step Two" value="step2" onstepblur="{!c.handleStepBlur}" />
    <lightning:progressStep label="Step Three" value="step3" onstepblur="{!c.handleStepBlur}" />
  </lightning:progressIndicator>
</aura:component>
```

The client-side controller:

```javascript
({
    handleStepBlur : function (cmp, evt, helper) {
        var stepIndex = evt.getParam('index'));
    }
})
```

## Usage Considerations

`lightning:progressStep` doesn't support the `click` event. To enable users to interactively update their progress to the next or previous steps, include a clickable element that updates the `currentStep` value on `lightning:progressIndicator`. For more information, see the [`lightning:progressIndicator documentation`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-progress-indicator.html).

## Accessibility

Each progress step is decorated with assistive text, which is also the label of that step. For the `base` type, you can use the Tab key to navigate from one step to the next. Press Shift+Tab to go to the previous step. For the `path` type, press Tab to activate the current step and use the Up and Down Arrow key or the Left and Right arrow key to navigate from one step to another.



**Specifications**



