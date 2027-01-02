---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89d286272608ceef715492bf6d532191f3617dc2d5cadd7cea475e386ef329b5
title: getListInfosByObjectName
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-get-list-infos-by-object-name.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-get-list-infos-by-object-name.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 720e9a9aa956bd35e375a176b0765e4b1f2871ec74c3f1930e8d2ca751c1dd7a
products:
  - Salesforce Platform
---
# `getListInfosByObjectName`

Use this wire to get the list views associated with a supported object.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getListInfosByObjectName } from "lightning/uiListsApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";

export default class Example extends LightningElement {
  @wire(getListInfosByObjectName, {
    objectApiName: ACCOUNT_OBJECT,
    pageSize: 10,
    recentListsOnly: true,
  })
  propertyOrFunction;
}
```

## User Interface API Resource

```html
GET /ui-api/list-info/${objectApiName}
```

See [Get List Views for an Object](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_lists_object_get.htm).

## Parameters

| Parameter Name    | Type    | Description                                                                                                                                                                             | Required?                               |
| ----------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `objectApiName`   | String  | The API name of a [supported object](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started_supported_objects.htm#ui_api_get_started_supported_objects). | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `pageSize`        | Number  | The number of list records viewed at one time. The default value is 20. Valid values are 1–2000.                                                                                        |                                         |
| `pageToken`       | Number  | A token that represents the page offset. To indicate where the page starts, use this value with the `pageSize` parameter. The maximum offset is 2000, and the default is 0.             |                                         |
| `q`               | String  | A search term to filter the results. Wildcards are supported.                                                                                                                           |                                         |
| `recentListsOnly` | Boolean | Indicates whether to get recent lists only (`true`) or not (`false`). The default is `false`.                                                                                           |                                         |

Read the data that's returned by the wire adapter using a property or function.

`propertyOrFunction`—A private property or function that receives the stream of data from the wire service.

- If a property is decorated with `@wire`, the results are returned to the property’s `data` property or `error` property.
- If a function is decorated with `@wire`, the results are returned in an object with a `data` property and an `error` property.


## Returns

- `data`–[List Info Summary Collection](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_list_info_summary_collection.htm)
- `error`–[FetchResponse](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)

## Usage

This code example fetches the list of list views for an object and displays the list view labels.


```html
<!-- wireGetListInfosByObjectName.html -->
<template>
   <lightning-card title="wireGetListInfosByObjectName">
       <template lwc:if={lists}>
           <div class="slds-m-around_medium">
               <template for:each={lists} for:item="list">
                   <li key={list.label}>{list.label}</li>
               </template>
           </div>
       </template>
   </lightning-card>
</template>
```

```javascript
// wireGetListInfosByObjectName.js
import { LightningElement, wire } from "lwc";
import { getListInfosByObjectName } from "lightning/uiListsApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";

export default class GetListOfLists extends LightningElement {
  error;
  lists;
  @wire(getListInfosByObjectName, {
    objectApiName: ACCOUNT_OBJECT.objectApiName,
    pageSize: 10,
  })
  listOfLists({ error, data }) {
    if (data) {
      this.lists = data.lists;
      this.error = undefined;
      debugger;
    } else if (error) {
      this.error = error;
      this.lists = undefined;
      debugger;
    }
  }
}
```

**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/lwc/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)
- [Salesforce Objects Supported by lightning/ui\*Api Modules](https://developer.salesforce.com/docs/platform/lwc/guide/reference-supported-objects.md)
