---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd023c2e0063ec23bd26d7380022cde0a9af6f0b47a97cc51e6394391a03f2ee
title: Dispatch a Custom Event From a Custom Data Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/data-table-custom-types-events.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-table-custom-types-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76500ff42c6ec724f67029cbd0f18d24285122b2dbb381bd91346a1f8cb28165
products:
  - Salesforce Platform
---
# Dispatch a Custom Event From a Custom Data Type

The `lightning-datatable` component fires several custom events, including the `rowselection` event when a row is selected.
For more information on the custom events available for `lightning-datatable`, see the [`lightning-datatable` reference documentation](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-datatable).

If these custom events don't meet your requirements, you can dispatch your own custom event and handle it from your parent component.

**note:** This documentation uses the term _`lightning-datatable` component_ and _datatable_ interchangeably.

## Example: Navigate to a Record with a Custom Data Type

Here's an example that navigates to a record when a custom data type is clicked. The datatable loads a Contact Picture column using a custom data type.

**tip:** This example modifies the [`customDataTypes` component](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/customDataTypes) in the lwc-recipes GitHub repo.

Clicking a contact's photo redirects you to the corresponding contact record page using the navigation service.

```ascii
customDataTypes
   ├──customDataTypes.html
   ├──customDataTypes.js
   ├──customDataTypes.js-meta.xml
   └──customPicture.html
```

The `customDataTypes.js` file imports and defines the `customPicture` data type within the same folder. To make the record ID available when the photo is clicked, the custom data type includes the `recordId` type attribute.

```
import LightningDatatable from "lightning/datatable";
import customPicture from "./customPicture.html";
export default class CustomDataTypes extends LightningDatatable {
  static customTypes = {
    customPictureType: {
      template: customPicture,
      standardCellLayout: true,
      typeAttributes: ["pictureUrl", "recordId"],
    },
    // Other Custom Types
  };
}
```

The `customPicture` template passes in the `pictureUrl` and `recordId` type attributes to the `c-custom-pic` child component, which is a new component you can create on your own that's not part of the [lwc-recipes repo](https://github.com/trailheadapps/lwc-recipes).

```
<template>
  <c-custom-pic picture-url={typeAttributes.pictureUrl} record-id={typeAttributes.recordId}>
  </c-custom-pic>
</template>
```

The `c-custom-pic` component includes a click handler. It displays an image based on the `pictureUrl` value passed in to the custom data type.

```
<template>
  <img
  src={pictureUrl}
  class="slds-avatar slds-avatar_circle slds-avatar_large"
  alt="Profile photo"
  title="Click photo to edit contact"
  onclick={handleClick}
  />
</template>
```

The click handler dispatches a `clicked` custom event with the `detail` property.

```
import { LightningElement, api } from 'lwc';

export default class CustomPic extends LightningElement {

  @api pictureUrl;
  @api recordId;

  handleClick() {
    const photoClickEvent = new CustomEvent("photoclick", {
        composed: true,
        bubbles: true,
        cancelable: true,
        detail: {
          pictureUrl: this.pictureUrl,
          recordId: this.recordId
        },
    });
    this.dispatchEvent(photoClickEvent);
  }
}
```

The `datatableCustomDataType` parent component listens to and handles the `photoclick` custom event.

```
<template>
    <lightning-card
        title="Datatable Custom Data Type"
        icon-name="custom:custom62"
    >
        <c-custom-data-types
            key-field="Id"
            data={data}
            show-row-number-column
            column-widths-mode="auto"
            columns={columns}
            onphotoclick={handlePhotoClick}>
          </c-custom-data-types>
      </lightning-card>
</template>
```

The parent component imports the `lightning/navigation` module so it can navigate to a record edit page.

```
import { LightningElement, wire } from 'lwc';
import { NavigationMixin } from "lightning/navigation";

import getContacts from '@salesforce/apex/ContactController.getContactList';

const COLS = [
    { label: 'First Name', fieldName: 'FirstName' },
    { label: 'Last Name', fieldName: 'LastName' },
    { label: 'Title', fieldName: 'Title' },
    { label: 'Phone', fieldName: 'Phone', type: 'phone'},
    { label: 'Email', fieldName: 'Email', type: 'email' },
    {
        label: 'Contact Picture',
        type: 'customPictureType',
        typeAttributes: {
            pictureUrl: { fieldName: 'Picture__c' },
            recordId: { fieldName: 'Id'}
        },
    }
];
export default class DatatableCustomDataType extends NavigationMixin(LightningElement) {
    columns = COLS;
    data = [];

    @wire(getContacts)
    contacts(result) {
        if (result.data) {
            this.data = result.data;
            this.error = undefined;

        } else if (result.error) {
            this.error = result.error;
            this.data = undefined;
        }
    }

    handlePhotoClick(e) {
        const { pictureUrl, recordId } = e.detail;

        // View the contact record
        this[NavigationMixin.Navigate]({
            type: "standard__recordPage",
            attributes: {
            recordId: recordId,
            actionName: "view",
            },
        });
    }
}
```

The `ContactController.cls` Apex class returns a list of contacts.

```
public with sharing class ContactController {
    @AuraEnabled(cacheable=true)
    public static List<Contact> getContactList() {
        return [
            SELECT
                Id,
                Name,
                FirstName,
                LastName,
                Title,
                Phone,
                Email,
                Picture__c
            FROM Contact
            WHERE Picture__c != NULL
            WITH USER_MODE
            LIMIT 10
        ];
    }
}
```

## Dispatch a Custom Event via a Slot

If you dispatch a custom event on a custom data type via the `customdatatypes` slot, you can handle the custom event on the `lightning-datatable` component. For example, add the `onphotoclick` handler like this.

```
<lightning-datatable
    key-field="Id"
    data={contacts.data}
    show-row-number-column
    column-widths-mode="auto"
    columns={columns}
    onphotoclick={handlePhotoClick}>
    <template if:true={showCustomTypes}>
        <c-custom-data-types slot="customdatatypes"></c-custom-data-types>
    </template>
</lightning-datatable>
```

For more information, see [Pass in Custom Data Types Using a Slot](https://developer.salesforce.com/docs/platform/lwc/guide/data-table-custom-types.md#pass-in-custom-data-types-using-a-slot).

**See Also**

- [Create a Custom Data Type](https://developer.salesforce.com/docs/platform/lwc/guide/data-table-custom-types.md)
- [Navigate to Pages, Records, and Lists](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate.md)
