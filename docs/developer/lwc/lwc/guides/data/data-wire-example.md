---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59900757902ec90b72c9a10b0374306b6fd4c1c5d35a9fa8c36308993813c71a
title: Get Record Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/data-wire-example.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-wire-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aead339b0e28cc25f97715a2c5a4a00aaf0cf730b6ab8caab47355bef5513b54
products:
  - Salesforce Platform
---
# Get Record Data

Let’s use the wire service to get record data and display some field names.

**tip:** This example uses the `wireGetRecordDynamicContact` component in the [github.com/trailheadapps/lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo. This component uses a dynamic schema—it doesn’t import references to fields. For an example that uses a static schema, see `wireGetRecordStaticContact` in the lwc-recipes repo.

This component renders a custom UI for a contact. To get the data, the component uses the [`getRecord`](https://developer.salesforce.com/docs/platform/lwc/reference/wire-adapters/reference-wire-adapters-record.md) wire adapter.

![Component UI showing record ID and record name.](https://developer.salesforce.com/media/get_record.png)

If the wire service provisions data, the template renders the name, title, phone, and email. If the wire service provisions an error, the template renders the `c-error-panel` component.


```html
<!-- wireGetRecordDynamicContact.html -->
<template>
  <lightning-card title="My Contact Record" icon-name="standard:contact">
    <template lwc:if={contact.data}>
      <div class="slds-m-around_medium">
        <p>{name}</p>
        <p>{title}</p>
        <p><lightning-formatted-phone value={phone}></lightning-formatted-phone></p>
        <p><lightning-formatted-email value={email}></lightning-formatted-email></p>
      </div>
    </template>
    <template lwc:if={contact.error}>
      <c-error-panel errors={contact.error}></c-error-panel>
    </template>
  </lightning-card>
</template>
```

Now let’s look at the component’s JavaScript.

First, the code imports the `getRecord` wire adapter from the `lightning/uiRecordApi` module, which is built on Lightning Data Service. Then it defines the fields to pass to the wire adapter.

The component uses `@api` to define a public `recordId` property. If the component is nested in a Lightning record page, which our component is, the Lightning page sets the value of `recordId`.

The `@wire` decorator tells [`getRecord`](https://developer.salesforce.com/docs/platform/lwc/reference/wire-adapters/reference-wire-adapters-record.md) to get the values of the specified fields on the record with the specified `$recordId`. The `$` means that the value is passed dynamically. When the value changes, the wire service provisions data and the component rerenders.

The data is provisioned to the `data` and `error` objects of the property decorated with `@wire`. In this example, that’s the `contact` property.

**note:** Since the default value for `data` that's returned by the property is `undefined`, this example depends on the `lwc:if` directive to check if `contact.data` has been populated with the contact record. The getters in your JavaScript code are called when `contact.data` has been populated with the contact record. Alternatively, use [getFieldValue(record, field)](https://developer.salesforce.com/docs/platform/lwc/reference/reference-get-field-value.md).

```javascript
// wireGetRecordDynamicContact.js
import { LightningElement, api, wire } from "lwc";
import { getRecord } from "lightning/uiRecordApi";

const FIELDS = ["Contact.Name", "Contact.Title", "Contact.Phone", "Contact.Email"];

export default class WireGetRecordDynamicContact extends LightningElement {
  @api recordId;

  @wire(getRecord, { recordId: "$recordId", fields: FIELDS })
  contact;

  get name() {
    return this.contact.data.fields.Name.value;
  }

  get title() {
    return this.contact.data.fields.Title.value;
  }

  get phone() {
    return this.contact.data.fields.Phone.value;
  }

  get email() {
    return this.contact.data.fields.Email.value;
  }
}
```

Look back at the HTML template. The `name`, `title`, `phone`, and `email` fields are bound to the JavaScript class using the `{}` syntax. In JavaScript, each property has a getter function that uses the `contact.data` object to access the value of its namesake field.

The structure of the returned data is the same as the structure returned by the User Interface API that `getRecord` is built on. In this case, the response is [Record](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_record.htm).

**note:** This example demonstrates data access via the returned JSON object. To simplify data access, use [`getFieldValue(record, field)`](https://developer.salesforce.com/docs/platform/lwc/reference/reference-get-field-value.md).

**See Also**

- [lightning/ui\*Api Wire Adapters and Functions](https://developer.salesforce.com/docs/platform/lwc/reference/reference-ui-api.md)
