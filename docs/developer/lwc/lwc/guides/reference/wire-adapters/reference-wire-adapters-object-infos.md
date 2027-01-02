---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d6ae5d3e08d0e41cd3e15edc08db25c0ac132e9f861db89b7cadea338e9b08b
title: getObjectInfos
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-object-infos.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-object-infos.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c2d112b115d5ebc85cd2ff3cc499f68f05a8e4ffd0cdd7ca1eb0ba4d48ea492
products:
  - Salesforce Platform
---
# `getObjectInfos`

Use this wire adapter to get metadata for multiple objects. The response includes metadata describing the fields, child relationships, record type, and theme for each object.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getObjectInfos } from "lightning/uiObjectInfoApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";
import OPPORTUNITY_OBJECT from "@salesforce/schema/Opportunity";

export default class GetObjectInfosExample extends LightningElement {
  @wire(getObjectInfos, { objectApiNames: [ACCOUNT_OBJECT, OPPORTUNITY_OBJECT] })
  propertyOrFunction;
}
```

## Parameters

| Parameter Name  | Type     | Description                                                                           | Required?                                  |
| --------------- | -------- | ------------------------------------------------------------------------------------- | ------------------------------------------ |
| `objectApiName` | String[] | The API name of a [supported object](https://developer.salesforce.com/docs/platform/reference/reference-supported-objects.md). | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

Read the data that's returned by the wire adapter using a property or function.

`propertyOrFunction`—A private property or function that receives the stream of data from the wire service.

- If a property is decorated with `@wire`, the results are returned to the property’s `data` property or `error` property.
- If a function is decorated with `@wire`, the results are returned in an object with a `data` property and an `error` property.


## Returns

- `data`—Contains a `results` object with [Object Info](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_object_info.htm) metadata and [status codes](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_errors.htm).
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)

Get the object metadata using `data.results`. The object metadata is returned in the same order they are requested. If a requested object contains an error, the error code and message are returned in `data.results[].result`. The `error` object is returned only if the server call fails.

```javascript
{
  "results": [
    {
      "result": ObjectInfo1,
      "statusCode": 200
    },
    {
      "result": ObjectInfo2,
      "statusCode": 200
    },
    {
      "result": [
                {
                    "errorCode": "FORBIDDEN",
                    "message": "You don't have access to this record. Ask your administrator for help or to request access."
                }
        ],
        "statusCode": 403
    }
  ]
}
```

## Usage

To get metadata for multiple objects, use `getObjectInfos`. To work with a single object, use [`getObjectInfo`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-object-info.md).

This example returns object info for Account and Opportunity.

```javascript
import { LightningElement, wire } from "lwc";
import { getObjectInfos } from "lightning/uiObjectInfoApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";
import OPPORTUNITY_OBJECT from "@salesforce/schema/Opportunity";

export default class WireGetObjectInfo extends LightningElement {
  objectApiNames = [ACCOUNT_OBJECT, OPPORTUNITY_OBJECT];

  @wire(getObjectInfos, { objectApiNames: "$objectApiNames" })
  objectInfos;

  get objectInfosStr() {
    return this.objectInfos ? JSON.stringify(this.objectInfos.data, null, 2) : "";
  }
}
```
