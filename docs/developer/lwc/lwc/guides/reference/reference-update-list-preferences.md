---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2feb6201f481d8e689ff611d0ae78d21a6d05e5ea7d615cc2042cc806151a26
title: updateListPreferences
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-update-list-preferences.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-update-list-preferences.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4ffbb47d6fb8d46ac3fd1701a595be79e0a168ea2cb04ebe1d9d79084eb8f40
products:
  - Salesforce Platform
---
# `updateListPreferences`

Use this wire adapter to update the preferences for a list view.

## Syntax

```javascript
import { updateListPreferences } from "lightning/uiListsApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";

export default class UpdateListPrefExample extends LightningElement {

  updateListPreferences({
    objectApiName: ACCOUNT_OBJECT,
    listViewApiName: "AllAccounts",
  });
}
```

## User Interface API Resource

```html
PATCH /ui-api/list-preferences/${objectApiName}/${listViewApiName}
```

See [Update List View Preferences](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_list_preferences_update.htm).

## Parameters

| Parameter Name    | Type     | Description                                                                                                                                                                  | Required?                               |
| ----------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `objectApiName`   | String   | The API name of a [supported object](https://developer.salesforce.com/docs/platform/lwc/guide/reference-supported-objects.html).                                             | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `listViewApiName` | String   | The API name of a list view, such as `AllAccounts`.                                                                                                                          | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `columnWidths`    | Object   | The column-width preferences for the list. Pass in a key-value pair with the name of the column and an integer.                                                              |                                         |
| `columnWrap`      | Object   | The column-wrapping preferences for the list. Pass in a key-value pair with the name of the column and a boolean.                                                            |                                         |
| `listReference`   | Object   | The reference information for the list.                                                                                                                                      |                                         |
| `orderedBy`       | String[] | The ordering preference for the list. Type [List Order Input[]](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_requests_list_order_by_input.htm). |                                         |

## Returns

- `data`—[List Info](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_list_metadata.htm)
- `error`–[FetchResponse](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)

## Usage

This code example updates a list view’s preferences and displays the updated values.


```html
<!-- wireUpdateListPreferences.html -->
<template>
   <lightning-card title="wireUpdateListPreferences">
       <lightning-button variant="brand" label="Update List View Preferences" title="Primary action" onclick={updateListViewPrefs} class="slds-m-left_x-small"></lightning-button>
       <template lwc:if={columnWidths}>
           <div class="slds-m-around_medium">
               <template for:each={columnWidths} for:item="col">
                   <li key={col}>{col}</li>
               </template>
           </div>
       </template>
   </lightning-card>
</template>
```

```javascript
// wireUpdateListPreferences.js
import { updateListPreferences } from "lightning/uiListsApi";
import { LightningElement, api } from "lwc";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";
export default class UpdateListPrefs extends LightningElement {
  error;
  columnWidths;
  @api async updateListViewPrefs() {
    updateListPreferences({
      objectApiName: ACCOUNT_OBJECT.objectApiName,
      listViewApiName: "AllAccounts",
      columnWidths: {
        Type: 200,
        "Owner.Alias": 200,
        Phone: 200,
        BillingState: 250,
        Name: 250,
      },
    })
      .then((result) => {
        this.columnWidths = Object.entries(result.data.columnWidths);
      })
      .catch((error) => {
        this.error = error;
      });
  }
}
```

**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/lwc/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)
- [Salesforce Objects Supported by lightning/ui\*Api Modules](https://developer.salesforce.com/docs/platform/lwc/guide/reference-supported-objects.md)
