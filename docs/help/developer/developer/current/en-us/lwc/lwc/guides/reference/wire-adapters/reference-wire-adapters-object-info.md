---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e59b879f9f0a43f874ec5094ea296c336e93c8d6a5721e21c0d945eabbbb8944
title: getObjectInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-object-info.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-object-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69593cda0fbfc5b0c6ec14ebb51e76d4a9fc22e940d0010f1af8ec621dc2a0d7
products:
  - Salesforce Platform
---
# `getObjectInfo`

Use this wire adapter to get metadata about a specific object. The response includes metadata describing the object’s fields, child relationships, record type, and theme.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getObjectInfo } from "lightning/uiObjectInfoApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";

export default class Example extends LightningElement {
  @wire(getObjectInfo, { objectApiName: ACCOUNT_OBJECT })
  propertyOrFunction;
}
```

## User Interface API Resource

```html
GET /ui-api/object-info/{objectApiName}
```

`getObjectInfo` uses this [User Interface API resource](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_object_info.htm).

## Parameters

| Parameter Name  | Type   | Description                                                                                                                      | Required?                                  |
| --------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `objectApiName` | String | The API name of a [supported object](https://developer.salesforce.com/docs/platform/lwc/guide/reference-supported-objects.html). | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

Read the data that's returned by the wire adapter using a property or function.

`propertyOrFunction`—A private property or function that receives the stream of data from the wire service.

- If a property is decorated with `@wire`, the results are returned to the property’s `data` property or `error` property.
- If a function is decorated with `@wire`, the results are returned in an object with a `data` property and an `error` property.


## Returns

- `data`—[Object Info](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_object_info.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)

## Usage

To get metadata for a single object, use `getObjectInfo`. To work with multiple objects, use [`getObjectInfos`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-object-infos.md).

This example returns the record type Ids and the Id that matches the record type name “Special Account”.

```javascript
import { LightningElement, api, wire, track } from "lwc";
import { getObjectInfo } from "lightning/uiObjectInfoApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";

export default class RecordFormWithRecordType extends LightningElement {
  // Flexipage provides recordId and objectApiName
  @api recordId;
  @api objectApiName;

  @track objectInfo;

  @wire(getObjectInfo, { objectApiName: ACCOUNT_OBJECT })
  objectInfo;

  get recordTypeId() {
    // Returns a map of record type Ids
    const rtis = this.objectInfo.data.recordTypeInfos;
    return Object.keys(rtis).find((rti) => rtis[rti].name === "Special Account");
  }
}
```

See [Compare Base Components](https://developer.salesforce.com/docs/platform/data/data-get-user-input.md) for a full example.

**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/data/data-error.md)
- [Salesforce Objects Supported by lightning/ui\*Api Modules](https://developer.salesforce.com/docs/platform/lwc/reference-supported-objects.md)
- [Compare Base Components](https://developer.salesforce.com/docs/platform/data/data-get-user-input.md)
