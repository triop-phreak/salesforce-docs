---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ae692bb90826b4aa4f8aaa0a5b6bf72fe5312261090e3ae7e89c714b1bc1e4c
title: getPicklistValuesByRecordType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-picklist-values-record.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-picklist-values-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60f2d0836022cdf665a5f1d4c113b4c87a367a5a0a3be94e969539ba5150671d
products:
  - Salesforce Platform
---
# `getPicklistValuesByRecordType`

Use this wire adapter to get the values for every picklist of a specified record type.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getPicklistValuesByRecordType } from "lightning/uiObjectInfoApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";

export default class Example extends LightningElement {
  @wire(getPicklistValuesByRecordType, {
    objectApiName: ACCOUNT_OBJECT,
    recordTypeId: "012000000000000AAA",
  })
  propertyOrFunction;
}
```

## User Interface API Resource

```html
GET /ui-api/object-info/{objectApiName}/picklist-values/{recordTypeId}
```

`getPicklistValuesByRecordType` uses this [User Interface API resource](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_picklist_values_collection.htm).

## Parameters

| Parameter Name  | Type   | Description                                                                                                                                                      | Required?                                  |
| --------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `objectApiName` | String | The API name of a [supported object](https://developer.salesforce.com/docs/platform/lwc/reference-supported-objects.md).                                                                                         | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `recordTypeId`  | String | The ID of the record type. Use the Object Info `defaultRecordTypeId` property, which is returned from [`getObjectInfo`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-object-info.md). | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

Read the data that's returned by the wire adapter using a property or function.

`propertyOrFunction`—A private property or function that receives the stream of data from the wire service.

- If a property is decorated with `@wire`, the results are returned to the property’s `data` property or `error` property.
- If a function is decorated with `@wire`, the results are returned in an object with a `data` property and an `error` property.


## Returns

- `data`—[Picklist Values Collection](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_picklist_values_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)

## Usage

Picklist values are scoped to a record type. `getPicklistValuesByRecordType` returns a collection of picklist values for all of the picklists of a specified record type. For more information, see [Build UI for Picklists](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_features_records_dependent_picklist.htm).

To retrieve picklist values for a specific field, use [`getPicklistValues`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-picklist-values.md) instead.

**note:** The `label` property in each returned picklist value is translated into the running user's language. For details, see [Translate Picklist Labels](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-picklist-values.md#translate-picklist-labels).

## Example

See the `wireGetPicklistValuesByRecordType` component in the [`lwc-recipes`](https://github.com/trailheadapps/lwc-recipes) GitHub repo.

**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/data/data-error.md)
- [Salesforce Objects Supported by lightning/ui\*Api Modules](https://developer.salesforce.com/docs/platform/lwc/reference-supported-objects.md)
