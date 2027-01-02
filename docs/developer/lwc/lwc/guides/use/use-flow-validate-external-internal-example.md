---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee03cc65f95dd0e0a745f4f6db03013ef9ad3027a05a17042070c2801ae83e72
title: "Example: Custom Validation for Components in Flows"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-validate-external-internal-example.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-validate-external-internal-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efd0bdef1f94552d1f45152bb36e79a953d17b7ba302d4c49a67a253ecdc56f0
products:
  - Salesforce Platform
---
# Example: Custom Validation for Components in Flows

Create a custom Lightning web component for a single input on a Screen element in a flow built with Flow Bulder. The component contains custom validation.

The `c-number-of-students` component contains a `lightning-input` component that supports number values. The flow contains validation to check whether the component’s value is equal to another value in the flow. When an invalid value is entered, the flow sends the input validation error message to the component to be stored. The component also validates the input using the `@api` validate method and displays an error message if the value is greater than 30. You can customize the error message to display above the component and to show the error message from the `numStudentsErrorLabel` resource.

The HTML file defines a `lightning-input` field for entering the number of students. It binds the input value to `numberOfStudents`. The `lightning-input` field listens for changes to trigger validation where the error message is displayed above the input component:


```html
<!-- numberOfStudents.html -->
<template>
  <div if:true={internalErrorToRender} class="slds-text-color_error slds-m-bottom_small">
    {internalErrorToRender}
  </div>

  <lightning-input
    label="Number of Students"
    type="number"
    value={_numberOfStudents}
    onchange={handleInputChange}
  >
  </lightning-input>

  <div if:true={externalErrorToRender} class="slds-m-bottom_small">
  <!-- This code renders the message while keeping existing styles intact-->

        <lightning-formatted-rich-text disable-linkify value={externalErrorToRender} />
  </div>
</template>
```

The JavaScript controller file manages the component's state and handles user interactions. The controller uses the `numberOfStudents(updatedNumberOfStudents)` setter method to perform validation inside the component if the component’s value changes due to user input or reactivity. If the value is invalid, it sets `internalErrorToRender` to the appropriate error message. The `hasUserInteracted` property tracks whether the user has interacted with the component. Checking the `hasUserInteracted` property prevents the component from showing an error until the user interacts with the component at least once.

The `handleInputChange(event)` method is triggered when the user changes the input value for the component. It then creates a `FlowAttributeChangeEvent` to notify the flow of the new value and dispatches this event. The `getInternalErrorMessageIfInvalid()` method checks if the number of students exceeds 30. If the value is invalid, it returns the error message from `numStudentsErrorLabel`. If the value is valid, it returns null.

The `validate()` method validates the input when the flow attempts to move forward. It calls `getInternalErrorMessageIfInvalid()` to get the internal error message. It returns an object with `isValid` set to true if there is no internal error or set to false if an internal message exists. The `errorMessage` property is set to null if there is no internal error message or set to the internal error message if one exists.

The flow calls the `setCustomValidity(externalErrorMessage)` method to pass in an external error message. If an external error is currently being rendered, it updates `externalErrorToRender` with the new message. It also stores the new message in `cachedExternalErrorMessage`.

The flow calls the `reportValidity()` method that requests the component to show all error messages. It sets `externalErrorToRender` to the value stored in `cachedExternalErrorMessage` and updates `internalErrorToRender` with the result of `getInternalErrorMessageIfInvalid()`.

```javascript
// numberOfStudents.js
import { LightningElement, api } from "lwc";
import { FlowAttributeChangeEvent } from "lightning/flowSupport";
import numStudentsErrorLabel from "@salesforce/label/numStudentsErrorLabel";

export default class NumberOfStudents extends LightningElement {
  _numberOfStudents = 0;
  internalErrorToRender = ""; // '' is falsy
  externalErrorToRender = ""; // '' is falsy
  cachedExternalErrorMessage = ""; // '' is falsy
  hasUserInteracted = false;

  @api
  get numberOfStudents() {
    return this._numberOfStudents;
  }
  set numberOfStudents(updatedNumberOfStudents) {
    this._numberOfStudents = updatedNumberOfStudents;

    if (this.hasUserInteracted) {
      this.internalErrorToRender = this.getInternalErrorMessageIfInvalid();
    }
  }

  handleInputChange(event) {
    this.hasUserInteracted = true;

    const attributeChangeEvent = new FlowAttributeChangeEvent(
      "numberOfStudents",
      event.detail.value,
    );
    this.dispatchEvent(attributeChangeEvent);
  }

  getInternalErrorMessageIfInvalid() {
    return this.numberOfStudents > 30 ? numStudentsErrorLabel : null;
  }

  @api
  validate() {
    const internalError = this.getInternalErrorMessageIfInvalid();
    return {
      isValid: internalError === null,

      errorMessage: internalError,
    };
  }

  @api
  setCustomValidity(externalErrorMessage) {
    if (this.externalErrorToRender) {
      this.externalErrorToRender = externalErrorMessage;
    }

    this.cachedExternalErrorMessage = externalErrorMessage;
  }

  @api reportValidity() {
    this.externalErrorToRender = this.cachedExternalErrorMessage;
    this.internalErrorToRender = this.getInternalErrorMessageIfInvalid();
  }
}
```

The XML configuration file exposes the component to flow screens by specifying `lightning\_\_FlowScreen` as a target. It also defines the `numberofStudents` property for the flow to interact with.

```xml
<!-- numberOfStudents.js-meta.xml -->
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata" fqn="c:numberOfStudents">
    <apiVersion>63.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__FlowScreen</target>
    </targets>
    <targetConfigs>
        <targetConfig targets="lightning__FlowScreen">
            <property name="numberOfStudents" type="Integer" label="Number of Students"/>
        </targetConfig>
    </targetConfigs>
</LightningComponentBundle>
```

**See Also**

- [Validation Methods for Screen Components](https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-validate-external-internal-methods.md)
- [Customize Input Validation Errors for Screen Components](https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-validate-external-internal-input.md)
