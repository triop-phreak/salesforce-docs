---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b72697e96887d83566134576966e1e24b0abd8637afec85efddccd7c4aac1ee
title: getRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-record.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce8594081ad48d571f5d8ae1f381380d92242c9422de70e97b62346469e81a86
products:
  - Salesforce Platform
---
# `getRecord`

Use this wire adapter to get a record’s data.

## Syntax

```javascript
import { LightningElement, wire } from 'lwc';
import { getRecord } from 'lightning/uiRecordApi';

@wire(getRecord, { recordId: string, fields: string|string[], optionalFields?: string|string[] })
propertyOrFunction

@wire(getRecord, { recordId: string, layoutTypes: string|string[],
                    modes?: string|string[], optionalFields?: string|string[] })
propertyOrFunction
```

## User Interface API Resource

```html
GET /ui-api/records/{recordId}
```

The `getRecord` wire adapter uses this [User Interface API resource](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_record_get.htm), but doesn’t support all its parameters.

## Parameters

| Parameter Name   | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Required?                                  |
| ---------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `recordId`       | String   | The ID of a record from a [supported object](https://developer.salesforce.com/docs/platform/lwc/reference-supported-objects.md).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `fields`         | String[] | Either `fields` or `layoutTypes` is required. A field or an array of fields to return. If the context user doesn’t have access to a field, an error is returned. If you’re not sure whether the context user has access to a field and you don’t want the request to fail if they don’t, use the `optionalFields` parameter. Specify field names in the format `ObjectApiName.FieldName` or `ObjectApiName.JunctionIdListName`. **[Polymorphic fields](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_relationships_and_polymorph_keys.htm) aren't supported. Including a polymorphic field in `fields` can result in an invalid field error.**                                                                                                                                                                                                                                                                                 | See description                            |
| `layoutTypes`    | String[] | Either `fields` or `layoutTypes` is required. Specifies the fields to return. If this property is specified, the response is a union of `layoutTypes`, `modes`, and `optionalFields`. <ul><li>`Compact`—Use this value to get a layout that contains a record’s key fields.</li><li>`Full`—Use this value to get a full layout.</li></ul> Not all objects support layouts, for example, [the Report object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_report.htm) doesn’t include a `describeLayout()` call. In this case, we recommend using `optionalFields` to specify a default set of fields. **To improve performance, specify fields instead of a layout whenever possible. Specify a layout only when you want the administrator, not the component, to control the fields that are provisioned. The component must handle receiving every field that is assigned to the layout for the context user.** | See description                            |
| `modes`          | String[] | Optional if `layoutTypes` is specified. If `layoutTypes` is not specified, this parameter is ignored. The access modes for the record. This value determines which fields to get from a layout. Layouts have different fields for create, edit, and view modes. <ul><li>`Create`—Use this mode if you intend to build UI that lets a user create a record.</li><li>`Edit`—Use this mode if you intend to build UI that lets a user edit a record.</li><li>`View`—(Default) Use this mode if you intend to build UI that displays a record.</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                              |                                            |
| `optionalFields` | String[] | An optional field name or an array of optional field names. If a field is accessible to the context user, it’s included in the response. If a field isn’t accessible to the context user, it isn’t included in the response, but it doesn’t cause an error. Specify field names in the format `ObjectApiName.FieldName` or `ObjectApiName.JunctionIdListName`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |                                            |

Read the data that's returned by the wire adapter using a property or function.

`propertyOrFunction`—A private property or function that receives the stream of data from the wire service.

- If a property is decorated with `@wire`, the results are returned to the property’s `data` property or `error` property.
- If a function is decorated with `@wire`, the results are returned in an object with a `data` property and an `error` property.


## Returns

- `data`—[Record](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_record.htm)

  In the Record response, don’t use the `recordTypeInfo` property. Instead, use the `recordTypeId` property, which is returned for every record.

- `error`—[`FetchResponse`](https://developer.salesforce.com/docs/platform/data/data-error.md)

## Usage

**tip:** To filter by criteria and work with dynamic record IDs easily, consider using the [GraphQL wire adapter](https://developer.salesforce.com/docs/platform/lwc/graphql/reference-graphql.md) instead.

This example loads the record with required and optional fields. Use `getRecord` and `getFieldValue` to get a record and display its fields values. Replace the `recordId` value with your own.

```javascript
import { LightningElement, wire } from "lwc";
import { getRecord, getFieldValue } from "lightning/uiRecordApi";
import NAME_FIELD from "@salesforce/schema/Account.Name";
import OWNER_NAME_FIELD from "@salesforce/schema/Account.Owner.Name";
import PHONE_FIELD from "@salesforce/schema/Account.Phone";
import INDUSTRY_FIELD from "@salesforce/schema/Account.Industry";

export default class Example extends LightningElement {
  @wire(getRecord, {
    recordId: "001456789012345678",
    fields: [NAME_FIELD, INDUSTRY_FIELD],
    optionalFields: [PHONE_FIELD, OWNER_NAME_FIELD],
  })
  account;

  get name() {
    return getFieldValue(this.account.data, NAME_FIELD);
  }

  get phone() {
    return getFieldValue(this.account.data, PHONE_FIELD);
  }

  get industry() {
    return getFieldValue(this.account.data, INDUSTRY_FIELD);
  }

  get owner() {
    return getFieldValue(this.account.data, OWNER_NAME_FIELD);
  }
}
```

Load the field values in a custom user interface.


```html
<template lwc:if={account.data}>
  <div class="slds-m-around_medium">
    <p>Account Name: {name}</p>
    <p>Industry: {industry}</p>
    <p>Phone: {phone}</p>
    <p>Owner: {owner}</p>
  </div>
</template>
```

This example loads the record by layout. Replace the `recordId` value with your own. Similar to the previous example, you can render field values using the `getFieldValue` wire adapter.

```javascript
import { LightningElement, wire } from "lwc";
import { getRecord } from "lightning/uiRecordApi";

export default class Example extends LightningElement {
  @wire(getRecord, { recordId: "001456789012345678", layoutTypes: ["Full"], modes: ["View"] })
  accountRecord;
}
```

See [Get Record Data](https://developer.salesforce.com/docs/platform/data/data-wire-example.md) for an example of using `getRecord` with a custom UI.

## Error Handling

Use a Promise with `then()` and `catch()` blocks. To display errors, use toasts provided by the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api, wire } from "lwc";
import { ShowToastEvent } from "lightning/platformShowToastEvent";
import { getRecord } from "lightning/uiRecordApi";

const FIELDS = ["Contact.Name", "Contact.Phone"];

export default class LoadContact extends LightningElement {
  @api recordId;
  contact;
  name;
  phone;
  @wire(getRecord, { recordId: "$recordId", fields: FIELDS })
  wiredRecord({ error, data }) {
    if (error) {
      let message = "Unknown error";
      if (Array.isArray(error.body)) {
        message = error.body.map((e) => e.message).join(", ");
      } else if (typeof error.body.message === "string") {
        message = error.body.message;
      }
      this.dispatchEvent(
        new ShowToastEvent({
          title: "Error loading contact",
          message,
          variant: "error",
        }),
      );
    } else if (data) {
      this.contact = data;
      this.name = this.contact.fields.Name.value;
      this.phone = this.contact.fields.Phone.value;
    }
  }
}
```

**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/data/data-error.md)
- [Salesforce Objects Supported by lightning/ui\*Api Modules](https://developer.salesforce.com/docs/platform/lwc/reference-supported-objects.md)
- [Get Record Data](https://developer.salesforce.com/docs/platform/data/data-wire-example.md)
- [createRecord(recordInput)](https://developer.salesforce.com/docs/platform/lwc/reference-create-record.md)
- [updateRecord(recordInput, clientOptions)](https://developer.salesforce.com/docs/platform/lwc/reference-update-record.md)
- [deleteRecord(recordId)](https://developer.salesforce.com/docs/platform/lwc/reference-delete-record.md)
