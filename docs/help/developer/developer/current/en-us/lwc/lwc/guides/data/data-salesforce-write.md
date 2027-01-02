---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdea0c4723a5b3e66becefc4046dc41fd37a7a8b75543fb8f898d419afd59e7b
title: Build Custom UI to Create and Edit Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/data-salesforce-write.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-salesforce-write.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12b93c9b4f5dc9ac5af3eeaee5093dd195db23c2072b566efbe407e39d95e878
products:
  - Salesforce Platform
---
# Build Custom UI to Create and Edit Records

If the `lightning-record*form` components don’t provide enough flexibility for your use case, use the imperative JavaScript functions in the `lightning/uiRecordApi` module to build UI that creates and edits records.

**tip:** Before you use the `lightning/uiRecordApi` module, see whether the `lightning-record*form` components meet your needs. See [Compare Base Components](https://developer.salesforce.com/docs/platform/lwc/data/data-get-user-input.md).

This document explains the `ldsCreateRecord` component in the [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo. The component asks for a name and creates an account with that name. When the account is created, it renders the account Id.

![Form that asks for an Account name and creates an account.](https://developer.salesforce.com/media/lds_create_record.png)

To create a record via JavaScript, call the `createRecord()` function. This component calls the function in the `createAccount` handler.


```html
<template>
  <lightning-card title="LdsCreateRecord" icon-name="standard:record">
    <div class="slds-m-around_medium">
      <lightning-input label="Id" disabled value={accountId}></lightning-input>
      <lightning-input
        label="Name"
        onchange={handleNameChange}
        class="slds-m-bottom_x-small"
      ></lightning-input>
      <lightning-button
        label="Create Account"
        variant="brand"
        onclick={createAccount}
      ></lightning-button>
    </div>
  </lightning-card>
</template>
```

The component’s JavaScript imports `createRecord` from the `lightning/uiRecordApi` module. To display notifications for error handling, it imports `ShowToastEvent` from `lightning/platformShowToastEvent`. It also imports references to the Account object and Account name field.

Specify the `apiName` and `fields` values for your `recordInput` object. In the example, we pass in `fields` on the `recordInput` object using a shorthand syntax, instead of passing in `fields: fields`. Then, pass the account name to `createRecord(recordInput)`, which creates an account record based on the name you provide.

Next, provide a handler that creates an account record using `createRecord(recordInput)`. In this example, the `handleNameChange(event)` method handles a `change` event from the component HTML file when a user enters an account name.

```
import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { createRecord } from 'lightning/uiRecordApi';
import { reduceErrors } from 'c/ldsUtils';
import ACCOUNT_OBJECT from '@salesforce/schema/Account';
import NAME_FIELD from '@salesforce/schema/Account.Name';

export default class LdsCreateRecord extends LightningElement {
    accountId;

    name = '';

    handleNameChange(event) {
        this.accountId = undefined;
        this.name = event.target.value;
    }

    async createAccount() {
        const fields = {};
        fields[NAME_FIELD.fieldApiName] = this.name;
        const recordInput = { apiName: ACCOUNT_OBJECT.objectApiName, fields };
        try {
            const account = await createRecord(recordInput);
            this.accountId = account.id;
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Success',
                    message: 'Account created',
                    variant: 'success'
                })
            );
        } catch (error) {
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Error creating record',
                    message: reduceErrors(error).join(', '),
                    variant: 'error'
                })
            );
        }
    }
}

```

The `createRecord(recordInput)` function returns a Promise object that resolves when the record is created. This component returns the `account.id` and sets it to the `accountId` property. If an error is returned in the async function, the promise is rejected. You can handle the error using the try/catch block.

**tip:** To update a record, see [updateRecord(recordInput, clientOptions)](https://developer.salesforce.com/docs/platform/lwc/reference/reference-update-record.md). To update multiple records using Apex, see [Display Data in a Table with Inline Editing](https://developer.salesforce.com/docs/platform/lwc/data/data-table-inline-edit.md).

**See Also**

- [lightning/ui\*Api Wire Adapters and Functions](https://developer.salesforce.com/docs/platform/lwc/reference/reference-ui-api.md)
- [Toast Notifications](https://developer.salesforce.com/docs/platform/lwc/use/use-toast.md)
- [Write Jest Tests: Test Imperative Apex Methods](https://developer.salesforce.com/docs/platform/lwc/testing/unit-testing-using-jest-create-tests.md#test-imperative-apex-methods)
