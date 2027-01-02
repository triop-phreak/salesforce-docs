---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 664c02a835d82a92a30290656aa754a331bc83b8869a713b265791b45578a235
title: getListObjectInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-get-list-object-info.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-get-list-object-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34c3c02649c37afe5a351477352ba3beb870b6b8781da04b5925409754505ba8
products:
  - Salesforce Platform
---
# `getListObjectInfo`

This wire adapter gets the metadata for a list view object.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getListObjectInfo } from "lightning/uiListsApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";
export default class Example extends LightningElement {
  @wire(getListObjectInfo, { objectApiName: ACCOUNT_OBJECT })
  propertyOrFunction;
}
```

## User Interface API Resource

```html
GET /ui-api/list-object-info/${objectApiName}
```

See [Get Metadata for a List View Object](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_lists_object_md_get.htm).

## Parameters

| Parameter Name  | Type   | Description                                                                                                                                                                             | Required?                               |
| --------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `objectApiName` | String | The API name of a [supported object](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started_supported_objects.htm#ui_api_get_started_supported_objects). | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

Read the data that's returned by the wire adapter using a property or function.

`propertyOrFunction`—A private property or function that receives the stream of data from the wire service.

- If a property is decorated with `@wire`, the results are returned to the property’s `data` property or `error` property.
- If a function is decorated with `@wire`, the results are returned in an object with a `data` property and an `error` property.


## Returns

- `data`–[List Object Info](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_list_object_info.htm)
- `error`–[FetchResponse](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)

## Usage

This code example fetches the list object info for an object and then displays the list of columns for the object.


```html
<!-- wireGetListObjectInfo.html -->
<template>
  <lightning-card title="wireGetListObjectInfo">
    <template lwc:if={columns}>
      <div class="slds-m-around_medium">
        <template for:each={columns} for:item="col">
          <li key={col.fieldApiName}>{col.fieldApiName} : {col.label}</li>
        </template>
      </div>
    </template>
  </lightning-card>
</template>
```

```javascript
// wireGetListObjectInfo.js
import { LightningElement, wire } from "lwc";
import { getListObjectInfo } from "lightning/uiListsApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";
export default class WireListInfoByName extends LightningElement {
  error;
  columns;
  @wire(getListObjectInfo, {
    objectApiName: ACCOUNT_OBJECT.objectApiName,
  })
  listObjectInfo({ error, data }) {
    if (data) {
      this.columns = data.columns;
      this.error = undefined;
    } else if (error) {
      this.error = error;
      this.columns = undefined;
    }
  }
}
```

**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/lwc/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)
- [Salesforce Objects Supported by lightning/ui\*Api Modules](https://developer.salesforce.com/docs/platform/lwc/guide/reference-supported-objects.md)
