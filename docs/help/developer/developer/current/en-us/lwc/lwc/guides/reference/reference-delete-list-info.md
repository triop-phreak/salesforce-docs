---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3a634a88aa9aa823f2e946491ca00e603421ef7dc641ed8034dd2789f34d446
title: deleteListInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-delete-list-info.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-delete-list-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc2292d833779aa2a323921db256201b5185489fa0bc19477346a2ab289542d4
products:
  - Salesforce Platform
---
# `deleteListInfo`

Use this wire adapter to delete a list view.

## Syntax

```javascript
import { deleteListInfo } from "lightning/uiListsApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";

deleteListInfo({ objectApiName: ACCOUNT_OBJECT, listViewApiName: "MyAccountListView" });
```

## User Interface API Resource

```html
DELETE /ui-api/list-info/${objectApiName}/${listviewApiName}
```

See [Delete List View Metadata](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_list_views_md_delete.htm).

## Parameters

| Parameter Name    | Type   | Description                                                                                                                      | Required?                               |
| ----------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `objectApiName`   | String | The API name of a [supported object](https://developer.salesforce.com/docs/platform/lwc/guide/reference-supported-objects.html). | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `listViewApiName` | String | The API name of a list view, such as `AllAccounts`.                                                                              | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

If a list view is deleted successfully, there’s no response.

- `error`–[FetchResponse](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)

## Usage

This code example deletes a list view when the button is clicked.


```html
<!-- wireDeletListInfo.html -->
<template>
   <lightning-card title="wireDeleteListInfo">
       <lightning-button variant="brand" label="Delete List View" title="Primary action" onclick={deleteListView} class="slds-m-left_x-small"></lightning-button>
       <template lwc:if={deleted}>
           <p>List View Deleted</p>
       </template>
       <template lwc:if={errorMessage}>
           <p>{errorMessage}</p>
       </template>

   </lightning-card>
</template>
```

```javascript
// wireDeleteListInfo.js
import { deleteListInfo } from "lightning/uiListsApi";
import { LightningElement, api } from "lwc";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";
export default class DeleteListInfo extends LightningElement {
  errorMessage;
  deleted;
  @api async deleteListView() {
    deleteListInfo({
      objectApiName: ACCOUNT_OBJECT.objectApiName,
      listViewApiName: "AllAccounts_deleteListInfoTest",
    })
      .then(() => {
        this.deleted = true;
        this.errorMessage = undefined;
      })
      .catch((error) => {
        this.errorMessage = error.body.message;
        this.deleted = undefined;
      });
  }
}
```

**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/lwc/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)
- [Salesforce Objects Supported by lightning/ui\*Api Modules](https://developer.salesforce.com/docs/platform/lwc/guide/reference-supported-objects.md)
