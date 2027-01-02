---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 530f0e0a8bf8a5246dc49ac54aa861d4d59c6f8a78d56d39a86bcd05db4fddc2
title: Progress Indicator (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/progressIndicator/aura-progress-indicator.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-progress-indicator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ce55859a97a0ed3fd25fd823b9bfbb3fa5c754941e598dd0c7368eb5be23ae9
products:
  - Salesforce Platform
---

# Progress Indicator (Beta)

**`lightning:progressIndicator`**

Provides a visual indication on the progress of a particular process. This component is available in version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-progress-indicator`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-progress-indicator.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


**note:** `lightning:progressIndicator` is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

A `lightning:progressIndicator` component displays a horizontal list of steps in a process, indicating the number of steps in a given process, the current step, as well as prior steps completed. For example, Sales Path uses a progress indicator to guide sales reps through the stages of the sales process.

You can create progress indicators with different visual styling by specifying the `type` attribute. Set `type="base"` to create a component that implements styling from [progress indicators](https://v1.lightningdesignsystem.com/components/progress-indicator/) in the Lightning Design System. Set `type="path"` to create a component that implements styling from [path](https://v1.lightningdesignsystem.com/components/path/) in the Lightning Design System. Stage coaching information isn't currently supported.

To create steps, use one or more [`lightning:progressStep`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-progress-step.html) components along with `label` and `value` attributes. To specify the current step, the `currentStep` attribute must match one of the `value` attributes on a `lightning:progressStep` component.

```html
<aura:component>
  <lightning:progressIndicator currentStep="step2">
    <lightning:progressStep label="Step One" value="step1" />
    <lightning:progressStep label="Step Two" value="step2" />
    <lightning:progressStep label="Step Three" value="step3" />
  </lightning:progressIndicator>
</aura:component>
```

If the type is not specified, the default type `base` is used. The `label` text is displayed in a tooltip when you hover over the step. If the progress indicator type is `path`, the label is displayed on hover if the step is completed or on the step itself if it's a current or incomplete step.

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

The component displays the current step in an active state. It marks all steps preceding the current step as completed.

## Implementing the Error State

To denote an error on the current step, set `hasError` to `true`. Only the `base` type supports the error state. This example creates a progress indicator that updates to the next step and applies an error on the current step.

```html
<aura:component>
  <aura:attribute name="current" default="s2" type="String" />
  <aura:attribute name="hasError" default="false" type="Boolean" />

  <lightning:progressIndicator
    currentStep="{!v.current}"
    type="base"
    hasError="{!v.hasError}"
  >
    <lightning:progressStep label="Step 1" value="s1" />
    <lightning:progressStep label="Step 2" value="s2" />
    <lightning:progressStep label="Step 3" value="s3" />
    <lightning:progressStep label="Step 4" value="s4" />
  </lightning:progressIndicator>
  <lightning:button label="Next step" onclick="{!c.nextStep}" />
  <lightning:button label="Show error" onclick="{!c.addError}" />
</aura:component>
```

Applying an error state on the current step updates the completed icon to an error icon, similar to the [progress indicator](https://v1.lightningdesignsystem.com/components/progress-indicator/#Error-in-a-Step) SLDS blueprint.

```js-markup
({
    nextStep: function(component, event, helper) {
        var next = "s3";
        component.set("v.current", next);
    },

    addError: function(component, event, helper) {
        component.set("v.hasError", true);
    }
})
```

## Accessibility

Each progress step is rendered with assistive text, which is also the label of that step. For the `base` type, you can use the Tab key to navigate from one step to the next. Press Shift+Tab to go to the previous step. The progress bar renders with `aria-valuenow` set to a scale of 0 to 100, which defines the current value for the progress bar. For example, if you have 4 steps and the third step is the current, `aria-valuenow` is set to 66, since 2 out of 3 bars are marked as completed. Similarly, the `aria-valuemin` and `aria-valuemax` attributes are set to 0 and 100 respectively.

For the `path` type, press Tab to set focus on the active stage and use the Up and Down Arrow keys or the Left and Right arrow keys to navigate from one stage to another. The `aria-selected` attribute on the hyperlink element associated to the stage is set to `true` when a stage receives focus and `false` when it doesn't receive focus.

When you navigate away from the current active stage, the stage remains the current stage but the shift in focus makes it inactive. Additionally:

- Navigating to an incomplete stage makes it an active incomplete stage, which changes its color from gray to dark blue
- Navigating to a completed stage makes it an active completed stage, which changes its color from green to dark blue



**Specifications**



