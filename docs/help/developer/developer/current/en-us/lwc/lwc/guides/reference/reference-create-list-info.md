---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 596d682c49918ec835eb0f29e8b930548ac38af9c6771dc19b8b96f751ac515d
title: createListInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-create-list-info.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-create-list-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 477e34853db70d950bbcebd3b38f557cc9ff9c96a30047a1c8d28b3a46d87845
products:
  - Salesforce Platform
---
# `createListInfo`

Use this wire adapter to create a list view associated with a supported object.

## Syntax

```javascript
import { createListInfo } from "lightning/uiListsApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";

createListInfo({ objectApiName: ACCOUNT_OBJECT, listViewApiName: "MyAccountListView" });
```

## User Interface API Resource

```html
POST /ui-api/list-info/${objectApiName}
```

See [Create a List View for an Object](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_lists_object_post.htm).

## Parameters

| Parameter Name      | Type     | Description                                                                                                                                                                             | Required?                               |
| ------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `objectApiName`     | String   | The API name of a [supported object](https://developer.salesforce.com/docs/platform/lwc/guide/reference-supported-objects.html).                                                        | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `listViewApiName`   | String   | The API name of a list view, such as `AllAccounts`.                                                                                                                                     | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `displayColumns`    | String[] | Display columns (field API names) for the list.                                                                                                                                         |                                         |
| `filterLogicString` | String   | The filter logic string, such as `(1 OR 2) and 3`. Indexes start with 1.                                                                                                                |                                         |
| `filteredByInfo`    | Object   | Filtering information for the list. Type [List Filter By Info Input](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_requests_list_filter_by_info_input.htm). |                                         |
| `label`             | String   | The list’s display label, such as All Accounts.                                                                                                                                         |                                         |
| `listShares`        | String[] | Objects that the list is shared with, if `visibility` is `Shared`.                                                                                                                      |                                         |
| `scope`             | Object   | Scope information for the list. See [List Scope Input](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_requests_list_scope_input.htm).                        |                                         |
| `visibility`        | String   | The list’s level of visibility. Valid values are: `Private`, `Public`, `Shared`.                                                                                                        |                                         |

## Returns

- `data`—[List Info](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_list_metadata.htm)
- `error`–[FetchResponse](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)

## Usage

This code example creates a new list view on the button click.


```html
<!-- wireCreateListInfo.html -->
<template>
   <lightning-card title="wireCreateListInfo">
       <lightning-button variant="brand" label="Create new List View" title="Primary action" onclick={createListView} class="slds-m-left_x-small"></lightning-button>
       <template lwc:if={displayColumns}>
           <div class="slds-m-around_medium">
               New list View display columns:
               <template title="thing" for:each={displayColumns} for:item="col">
                   <p key={col.fieldApiName}>{col.fieldApiName} : {col.label}</p>
               </template>
           </div>
       </template>
   </lightning-card>
</template>
```

```javascript
// wireCreateListInfo.js
import { createListInfo } from "lightning/uiListsApi";
import { LightningElement, api } from "lwc";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";
export default class CreateListInfo extends LightningElement {
  error;
  displayColumns;
  @api async createListView() {
    createListInfo({
      objectApiName: ACCOUNT_OBJECT.objectApiName,
      listViewApiName: "AllAccounts_createListInfoTest",
    })
      .then((result) => {
        this.displayColumns = result.data.displayColumns;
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
