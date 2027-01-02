---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31cfe156f0e09de6c917f69a5ebc28f3fc9376331a7c6050b5c66a4acb68bea7
title: getRecordCreateDefaults
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-create-record-values.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-create-record-values.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc5f7b39ec3ca300d1f439db27b0c6bafedc72a9c3260647fa5af00411f77b01
products:
  - Salesforce Platform
---
# `getRecordCreateDefaults`

Use this wire adapter to get default information and data needed to create a record.

## Syntax

```javascript
import { getRecordCreateDefaults } from 'lightning/uiRecordApi';
@wire(getRecordCreateDefaults, { objectApiName: string })
propertyOrFunction;
```

## User Interface API Resource

```html
GET /ui-api/record-defaults/create/{objectApiName}
```

`getRecordCreateDefaults` uses this [User Interface API resource](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_record_defaults_create.htm).

## Parameters

| Parameter Name   | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                   | Required?                                  |
| ---------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `objectApiName`  | String   | A [supported object](https://developer.salesforce.com/docs/platform/lwc/reference-supported-objects.md).                                                                                                                                                                                                                                                                                                                                      | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `formFactor`     | String[] | The layout display size for the record. An array containing any of these values: <ul><li>`Large`—(Default) Layout for desktop display size.</li><li>`Medium`—Layout for tablet display size.</li><li>`Small`—Layout for phone display size.</li>To get a value to pass as the `formFactor`, use the [`@salesforce/client/formFactor`](https://developer.salesforce.com/docs/platform/create/create-client-form-factor.md) module.</ul> |                                            |
| `recordTypeId`   | String   | The ID of the record type (RecordType object) for the new record. If not provided, the default record type is used.                                                                                                                                                                                                                                                                           |                                            |
| `optionalFields` | String[] | An optional array of field names. If an optional field is accessible to the context user, it’s included in the response. Specify names in the format `['ObjectApiName.FieldName']`.                                                                                                                                                                                                           |                                            |

Read the data that's returned by the wire adapter using a property or function.

`propertyOrFunction`—A private property or function that receives the stream of data from the wire service.

- If a property is decorated with `@wire`, the results are returned to the property’s `data` property or `error` property.
- If a function is decorated with `@wire`, the results are returned in an object with a `data` property and an `error` property.


## Returns

- `data`—[Record Defaults](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_record_defaults.htm)

  In the response, don’t use the `recordTypeInfo` property. Instead, use the `recordTypeId` property, which is returned for every record.

- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)

## Usage

To create UI that lets a user create a record, first get information about which fields are required. This adapter’s response contains the default field values for a new record of the object type specified in `{apiName}`. It also contains object metadata and the corresponding layout for Create mode. In the Salesforce user interface, an admin with “Customize Application” permission can mark a field as required in a layout. When you’re building UI, to determine which fields to mark as required in a layout for create and update, use the `ObjectInfo.fields[fieldName].required` property.

**tip:** The `ldsGenerateRecordInputForCreate` component in the [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo shows an example on how to use `getRecordCreateDefaults`.

**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/data/data-error.md)
- [Salesforce Objects Supported by lightning/ui\*Api Modules](https://developer.salesforce.com/docs/platform/lwc/reference-supported-objects.md)
