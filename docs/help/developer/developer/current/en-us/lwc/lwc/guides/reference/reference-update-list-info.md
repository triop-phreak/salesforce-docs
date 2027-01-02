---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab38f159836b2766d6e068e8d83380473a51e173133e9c3abc397d34542584f9
title: updateListInfoByName
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-update-list-info.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-update-list-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce735e4d1e10734651a386a0a81c9ac632fcd43108345cca3486c1ca93c9b8dc
products:
  - Salesforce Platform
---
# `updateListInfoByName`

Use this wire adapter to update a list view’s metadata.

## Syntax

```javascript
import { updateListInfoByName } from "lightning/uiListsApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";

updateListInfoByName({
  objectApiName: ACCOUNT_OBJECT,
  listViewApiName: "MyAccountListView",
  label: "NewListViewLabel",
});
```

## User Interface API Resource

```html
PATCH /ui-api/list-info/${objectApiName}/${listViewApiName}
```

See [Update List View Metadata](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_list_views_md_patch.htm).

## Parameters

| Parameter Name      | Type     | Description                                                                                                                                                                               | Required?                               |
| ------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `objectApiName`     | String   | The API name of a [supported object](https://developer.salesforce.com/docs/platform/lwc/guide/reference-supported-objects.html).                                                          | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `listViewApiName`   | String   | The API name of a list view, such as `AllAccounts`.                                                                                                                                       | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `displayColumns`    | String[] | The display columns (field API names) for the list.                                                                                                                                       |                                         |
| `filterLogicString` | String   | The filter logic string, such as `(1 OR 2) and 3`. Indexes start with 1.                                                                                                                  |                                         |
| `filteredByInfo`    | Object   | Filtering information for the list. Type [List Filter By Info Input[]](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_requests_list_filter_by_info_input.htm). |                                         |
| `label`             | String   | The list’s display label. For example, All Accounts.                                                                                                                                      |                                         |
| `listShares`        | String[] | Objects the list is shared with, if `visibility` is set to `Shared`.                                                                                                                      |                                         |
| `scope`             | Object   | The scope information for the list. See [List Scope Input](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_requests_list_scope_input.htm).                      |                                         |
| `visibility`        | String   | The list’s visibility. Valid values are: <ul><li>`Private`</li><li>`Public`</li><li>`Shared`</li></ul>.                                                                                   |                                         |

## Returns

- `data`—[List Info](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_list_metadata.htm)
- `error`–[FetchResponse](https://developer.salesforce.com/docs/platform/lwc/guide/data-error.html)

## Usage

This code example updates the list view’s label on the button click.


```html
<!-- wireUpdateListInfoByName.html -->
<template>
   <lightning-card title="wireUpdateListInfo">
       <lightning-button variant="brand" label="Update List View" title="Primary action" onclick={updateListView} class="slds-m-left_x-small"></lightning-button>
       <template lwc:if={label}>
           <div class="slds-m-around_medium">
               <p key={label}>New ListView Label: {label}</p>
           </div>
       </template>
   </lightning-card>
</template>
```

```javascript
// wireUpdateListInfoByName.js
import { updateListInfoByName } from "lightning/uiListsApi";
import { LightningElement, api } from "lwc";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";
export default class UpdateListInfo extends LightningElement {
  error;
  label;
  @api async updateListView() {
    updateListInfoByName({
      objectApiName: ACCOUNT_OBJECT.objectApiName,
      listViewApiName: "AllAccounts",
      label: "New Label",
    })
      .then((result) => {
        this.label = result.data.label;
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
