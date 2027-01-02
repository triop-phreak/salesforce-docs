---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d05b77fb1c638c9e8c503f7e482a1bae1b46bd58761a601f55d764b42046218c
title: Usage Considerations for Working with Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/data-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be81759999d52c30d1c0f104581390b53c778b546f042f527f09a76be1454739
products:
  - Salesforce Platform
---
# Usage Considerations for Working with Records

Working with records using base components make Lightning Data Service available to you without additional configuration, but there are a few custom use cases to consider.

Consider the following use cases.

- To display a record form based on a record type, which includes picklist values based on the record type, get the record type Id.
- To notify a parent component about a successful record submission, dispatch and handle a custom event.

## Get Record Type Id

Picklist fields display values according to your record types. When working with `lightning-record-form` or `lightning-record-edit-form`, you must provide a record type Id if you have multiple record types on an object and you don’t have a default record type. Otherwise, the default record type Id is used.

To retrieve record type information, use the [`getObjectInfo` wire adapter](https://developer.salesforce.com/docs/platform/lwc/reference/wire-adapters/reference-wire-adapters-object-info.md).

## Example: Use the record-type-id Attribute

Display a record create form based on a record type by providing the `record-type-id` attribute. This example shows a form that you can place on an account record page. The form displays fields, which include a picklist with values based on the given record type Id.


```html
<template>
  <lightning-card title="Record Form with Record Type" icon-name="standard:account">
    <div lwc:if={objectInfo.data} class="slds-m-around_medium">
      <lightning-record-form
        object-api-name={objectApiName}
        record-type-id={recordTypeId}
        fields={fields}
      >
      </lightning-record-form>
    </div>
  </lightning-card>
</template>
```

Import the `getObjectInfo` module and a reference to the account object. The `recordTypeId` getter returns the Id that matches the record type name `Special Account`.

```javascript
import { LightningElement, api, wire, track } from "lwc";
import { getObjectInfo } from "lightning/uiObjectInfoApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";
import NAME_FIELD from "@salesforce/schema/Account.Name";
import PHONE_FIELD from "@salesforce/schema/Account.Phone";
import INDUSTRY_FIELD from "@salesforce/schema/Account.Industry";

export default class RecordFormWithRecordType extends LightningElement {
  // Flexipage provides recordId and objectApiName
  @api recordId;
  @api objectApiName;

  @track objectInfo;

  // Define fields to display in form
  // Industry field is a picklist
  fields = [NAME_FIELD, PHONE_FIELD, INDUSTRY_FIELD];

  @wire(getObjectInfo, { objectApiName: ACCOUNT_OBJECT })
  objectInfo;

  get recordTypeId() {
    const rtis = this.objectInfo.data.recordTypeInfos;
    return Object.keys(rtis).find((rti) => rtis[rti].name === "Special Account");
  }
}
```

The `recordTypeInfos` property returns a map of record type Ids that are available in your org.

## Handle a Custom Event on a Form

The `lightning-record-form`, `lightning-record-edit-form`, and `lightning-record-view-form` components come with event handling via `onsubmit`, `onsuccess`, and `onerror` attributes. To pass your form data to the container component, create a custom event.

Let’s say you have a container component `c-wrapper`, and your form is in the component `c-account-creator`. Let’s pass the Id of the new record to the container component. In `c-wrapper`, create an instance of `c-account-creator`.


```html
<!-- wrapper.html -->
<template>
  <c-account-creator onnewrecord={handleNewRecord}></c-account-creator>
</template>
```

When the record is created successfully, the `newrecord` event is dispatched by the `onsuccess` handler on `lightning-record-form`, which then calls the `handleNewRecord` method with the record Id.

```javascript
// wrapper.js
import { LightningElement } from "lwc";

export default class Wrapper extends LightningElement {
  recordId;

  /**
   * Handles the new record event.
   */
  handleNewRecord(evt) {
    const recordId = evt.detail.data.id;
    this.recordId = recordId;
  }
}
```

In `c-account-creator`, the `createStatus` property displays a message with the Id of the newly created record.

**note:** The Id is not available on the `submit` event. Use the `success` event to return the Id.


```html
<!-- c-account-creator -->
<template>
  <lightning-record-form
    object-api-name={accountObject}
    fields={accountFields}
    mode="edit"
    onsuccess={handleAccountCreated}
  >
  </lightning-record-form>
  <span class="slds-m-around_small status">{createStatus}</span>
</template>
```

The `handleAccountCreated` method handles the `success` event.

```javascript
import { LightningElement } from "lwc";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";
import NAME_FIELD from "@salesforce/schema/Account.Name";
import WEBSITE_FIELD from "@salesforce/schema/Account.Website";

/**
 * Creates Account records.
 */
export default class AccountCreator extends LightningElement {
  /** Status message when creating an Account. */
  createStatus = "";

  accountObject = ACCOUNT_OBJECT;

  accountFields = [NAME_FIELD, WEBSITE_FIELD];

  /** Handles successful Account creation. */
  handleAccountCreated(evt) {
    this.createStatus = `Account record created. Id is ${evt.detail.id}.`;

    const event = new CustomEvent("newrecord", {
      detail: { data: evt.detail },
    });
    this.dispatchEvent(event);
  }
}
```

## Override Standard Actions

To replace standard actions like **New**, **Edit**, **View**, **Clone**, or **List** buttons on object pages (similar to standard action overrides in Visualforce), wrap your Lightning web component in an Aura component that implements the `lightning:actionOverride` interface.

For an example of overriding the **New** action to prepopulate default field values, see [Handle Default Field Values Using an Override Action](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate-default.md#handle-default-field-values-using-an-override-action).

To learn about which experiences support Lightning web components directly, see [Supported Experiences](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-supported-experiences.md).

**note:** Quick Actions are different from action overrides. Quick Actions add custom buttons to page layouts, while action overrides replace standard platform buttons. To add custom actions with Lightning web components, see [Use Quick Actions](https://developer.salesforce.com/docs/platform/lwc/use/use-quick-actions.md).
