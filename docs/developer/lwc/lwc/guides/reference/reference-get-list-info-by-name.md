---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b216c768d12cfd99d2e67599446c9d2cd36559517117c70e3510d2ca490696db
title: getListInfoByName
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-get-list-info-by-name.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-get-list-info-by-name.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c41c16a66a08ac0989cbaa8e79d2dfdf2f1fc362f8f1e9ce3cae3acd3c4d86a0
products:
  - Salesforce Platform
---
# `getListInfoByName`

Use this wire adapter to get the metadata for a list view.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getListInfoByName } from "lightning/uiListsApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";

export default class Example extends LightningElement {
  @wire(getListInfoByName, { objectApiName: ACCOUNT_OBJECT, listViewApiName: "AllAccounts" })
  propertyOrFunction;
}
```

## User Interface API Resource

```html
GET /ui-api/list-info/${objectApiName}/${listViewApiName}
```

See [Get List View Metadata](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_list_views_md.htm?search_text=list-info)

## Parameters

| Parameter Name    | Type   | Description                                                                                                                      | Required?                               |
| ----------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `objectApiName`   | String | The API name of a [supported object](https://developer.salesforce.com/docs/platform/lwc/guide/reference-supported-objects.html). | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `listViewApiName` | String | The API name of a list view, such as `AllAccounts`.                                                                              | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

Read the data that's returned by the wire adapter using a property or function.

`propertyOrFunction`—A private property or function that receives the stream of data from the wire service.

- If a property is decorated with `@wire`, the results are returned to the property’s `data` property or `error` property.
- If a function is decorated with `@wire`, the results are returned in an object with a `data` property and an `error` property.


## Returns

- `data`—[List Info](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_list_metadata.htm#topic-title)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)

## Usage

This code example fetches the List Info by API name, then iterates through the list of display columns in the List Info.

**note:** To retrieve metadata for a batch of list views, use [getListInfosByName](https://developer.salesforce.com/docs/platform/lwc/guide/reference-get-list-infos-by-name.md) instead.


```html
<!-- wireListInfoByName.html -->
<template>
  <lightning-card title="wireListInfoByName">
    <template lwc:if={displayColumns}>
      <div class="slds-m-around_medium">
        <template for:each={displayColumns} for:item="col">
          <p key={col.fieldApiName}>{col.fieldApiName} : {col.label}</p>
        </template>
      </div>
    </template>
  </lightning-card>
</template>
```

```javascript
// wireListInfoByName.js
import { LightningElement, wire } from "lwc";
import { getListInfoByName } from "lightning/uiListsApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";
export default class WireListInfoByName extends LightningElement {
  error;
  displayColumns;
  @wire(getListInfoByName, {
    objectApiName: ACCOUNT_OBJECT.objectApiName,
    listViewApiName: "AllAccounts",
  })
  listInfo({ error, data }) {
    if (data) {
      this.displayColumns = data.displayColumns;
      this.error = undefined;
    } else if (error) {
      this.error = error;
      this.displayColumns = undefined;
    }
  }
}
```

**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/lwc/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)
- [Salesforce Objects Supported by lightning/ui\*Api Modules](https://developer.salesforce.com/docs/platform/lwc/guide/reference-supported-objects.md)
