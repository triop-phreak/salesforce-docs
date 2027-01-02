---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fad98cddb961a9865ddbafbea047e2ba3a0a0018b272ed40c598a9602fc8a760
title: Create Screen Quick Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-quick-actions-screen.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-quick-actions-screen.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b77e2f5d4e14bccec7971a5f4078eb22857510fb54de34346d2682a297d6afb8
products:
  - Salesforce Platform
---
# Create Screen Quick Actions

A screen quick action appears in a modal window. Provide your own markup or use the `lightning-quick-action-panel` component for a consistent user interface based on Lightning Design System.

To enable your component to be used as a screen quick action, configure a target. See [Configure a Component for Quick Actions](https://developer.salesforce.com/docs/platform/lwc/use/use-config-for-quick-actions.md).

Unlike other [Lightning web components on record pages](https://developer.salesforce.com/docs/platform/lwc/use/use-record-context.md), LWC quick actions don’t pass in `recordId` through `connectedCallback()`. To capture `recordId` when the framework assigns it, declare an `@api` setter that stores the value in a private field. In your template and JavaScript, reference `this._recordId` to read the record ID.

```javascript
_recordId;
@api set recordId(value) {
    this._recordId = value;
}
```

## Open and Close the Modal Window

A screen quick action opens a Lightning web component in a modal window. To close the modal window programmatically, for example, to create a **Cancel** button, build UI that dispatches the custom event `CloseActionScreenEvent`. Import the event from the `lightning/actions` module.

```javascript
import { CloseActionScreenEvent } from "lightning/actions";
```

The following sections contain complete code samples.

**note:** If you build a screen quick action with custom footer buttons, pressing **X** only closes the modal, there are no hooks to execute additional logic on close. If a screen quick action has logic that executes on **Cancel**, the logic is bypassed when the panel closes.

## Use `lightning-quick-action-panel` for a Consistent UI

To provide a consistent Salesforce UI, wrap your Lightning web component in a [`lightning-quick-action-panel`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-quick-action-panel) component, which provides a header, body, and footer consistent with the [modal blueprint](https://v1.lightningdesignsystem.com/components/modals/) in the Salesforce Lightning Design System.


```html
<template>
  <lightning-quick-action-panel header="My action">
    Here's some content for the modal body.

    <div slot="footer">
      <lightning-button variant="neutral" label="Cancel"></lightning-button>
      <lightning-button variant="brand" label="Save" class="slds-m-left_x-small"></lightning-button>
    </div>
  </lightning-quick-action-panel>
</template>
```

## Create a Form in the Modal Body

One way to create the modal body is to use the `lightning-record-edit-form` component with field values populated by `lightning-input-field` components. The cancel and submit buttons must be nested within the `lightning-record-edit-form` component, so with this approach the footer slot isn't needed.

This example creates a form that populates the name and phone fields on the `lightning-record-edit-form` without a footer. It renders a modal window with a header containing the text **Edit Fields Action**.


```html
<template>
  <lightning-quick-action-panel header="Edit Fields Action">
    <lightning-record-edit-form
      record-id={recordId}
      object-api-name={objectApiName}
      onsuccess={handleSuccess}>
      <lightning-input-field field-name="Name"></lightning-input-field>
      <lightning-input-field field-name="Phone"></lightning-input-field>
      <lightning-button variant="neutral" label="Cancel"></lightning-button>
      <lightning-button variant="brand" class="slds-m-left_x-small" label="Save" type="submit">
      </lightning-button>
    </lightning-record-edit-form>
  </lightning-quick-action-panel>
</template>
```

When a user clicks the submit button, the `handleSuccess` event handler is called. The handler closes the modal window using the `CloseActionScreenEvent` function.

```javascript
import { LightningElement, api } from "lwc";
import { ShowToastEvent } from "lightning/platformShowToastEvent";
import { CloseActionScreenEvent } from "lightning/actions";

export default class QuickEditFormExample extends LightningElement {
  @api recordId;
  @api objectApiName;

  handleSuccess(e) {
    // Close the modal window and display a success toast
    this.dispatchEvent(new CloseActionScreenEvent());
    this.dispatchEvent(
      new ShowToastEvent({
        title: "Success",
        message: "Record updated!",
        variant: "success",
      }),
    );
  }
}
```

## Create a Custom Form with Buttons in the Footer

You can create a form in the modal body using `lightning-input` and `lightning-button` components. With this approach, use the `lightning-quick-action-panel` component's footer slot to contain the buttons.

This example creates a form for a quick action on a contact record similar to the previous example, and uses buttons in the footer because it doesn't use a record form component. The field displays the initial values using the `getRecord` wire adapter.


```html
<lightning-quick-action-panel header="Quick Contact Edit">
  <template lwc:if={contact.data}>
    <lightning-input
      label="First Name"
      value={firstname}
      class="slds-m-bottom_x-small">
    </lightning-input>
    <lightning-input
      label="Last Name"
      value={lastname}
      onchange={handleLastNameChange}
      class="slds-m-bottom_x-small"
      required>
    </lightning-input>
    <lightning-input
      label="Phone"
      type="tel"
      value={phone}
      class="slds-m-bottom_x-small">
    </lightning-input>
  </template>
  <div slot="footer">
    <lightning-button variant="neutral" label="Cancel" onclick={handleCancel}></lightning-button>
    <lightning-button
      variant="brand"
      class="slds-m-left_x-small"
      label="Save"
      type="submit"
      onclick={handleSubmit}
      disabled={disabled}>
    </lightning-button>
  </div>
</lightning-quick-action-panel>
```

The **Save** button is disabled if the Last Name field is blank. Clicking the **Save** button closes the modal window and displays a toast if the save is successful. To save your record changes, call [`updateRecord(recordInput, clientOptions)`](https://developer.salesforce.com/docs/platform/lwc/reference/reference-update-record.md).

```javascript
import { LightningElement, api, wire } from "lwc";
import { getRecord, getFieldValue } from "lightning/uiRecordApi";
import { updateRecord } from "lightning/uiRecordApi";
import { CloseActionScreenEvent } from "lightning/actions";
import { ShowToastEvent } from "lightning/platformShowToastEvent";
import FNAME_FIELD from "@salesforce/schema/Contact.FirstName";
import LNAME_FIELD from "@salesforce/schema/Contact.LastName";
import PHONE_FIELD from "@salesforce/schema/Contact.Phone";

const FIELDS = [FNAME_FIELD, LNAME_FIELD, PHONE_FIELD];

export default class QuickEditExample extends LightningElement {
  disabled = false;
  @api recordId;
  @api objectApiName;

  @wire(getRecord, { recordId: "$recordId", fields: FIELDS })
  contact;

  get firstname() {
    return getFieldValue(this.contact.data, FNAME_FIELD);
  }

  get lastname() {
    return getFieldValue(this.contact.data, LNAME_FIELD);
  }

  get phone() {
    return getFieldValue(this.contact.data, PHONE_FIELD);
  }

  handleCancel(event) {
    // Add your cancel button implementation here
    this.dispatchEvent(new CloseActionScreenEvent());
  }

  handleLastNameChange(event) {
    // Display field-level errors if last name field is empty.
    if (!event.target.value) {
      event.target.reportValidity();
      this.disabled = true;
    } else {
      this.disabled = false;
    }
  }

  handleSubmit(e) {
    // Add your updateRecord implementation

    // Close the modal window and display a success toast
    this.dispatchEvent(new CloseActionScreenEvent());
    this.dispatchEvent(
      new ShowToastEvent({
        title: "Success",
        message: "Record updated!",
        variant: "success",
      }),
    );
  }
}
```

## Get Information about the Page

You can use standard LWC features to get information about the current page, including a page reference from the navigation service, the record ID, and the object API name of the current record.

To return the page reference, import `CurrentPageReference` from [`lightning/navigation`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-navigation). See [Navigate to Pages, Records, and Lists](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate.md).

To get the record ID and object API name, expose `recordId` and `objectApiName` as properties. See [Make a Component Aware of Its Record Context](https://developer.salesforce.com/docs/platform/lwc/use/use-record-context.md) and [Make a Component Aware of Its Object Context](https://developer.salesforce.com/docs/platform/lwc/use/use-object-context.md).

This example displays the record ID and object API name of the current record. It also returns the [current page reference](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate-add-params-url.md), which describes the current page and its state.


```html
<template>
  <p>These two fields are auto-populated based on the record context:</p>
  <p>RecordId: <i>{recordId}</i>, objectApiName: <i>{objectApiName}</i></p>
  <p>{pageRefString}</p>
</template>
```

```javascript
import { LightningElement, api, wire } from "lwc";
import { CurrentPageReference } from "lightning/navigation";

export default class RecordContextAction extends LightningElement {
  @api recordId;
  @api objectApiName;

  @wire(CurrentPageReference)
  pageRef;

  get pageRefString() {
    return JSON.stringify(this.pageRef);
  }
}
```

**See Also**

- [Work with Records Using Base Components](https://developer.salesforce.com/docs/platform/lwc/data/data-get-user-input-intro.md)
