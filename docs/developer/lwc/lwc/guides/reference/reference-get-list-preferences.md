---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d55d2037b2fe37d45784da43991492f3216058f34ee7e5d26b4bbd3dc991edf2
title: getListPreferences
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-get-list-preferences.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-get-list-preferences.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30aa26c30772b9f43d78e70c63c6ae661b22c7ee751c4ad4a6710b13a60bb80c
products:
  - Salesforce Platform
---
# `getListPreferences`

Use this wire adapter to get the preferences for a list view.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getListPreferences } from "lightning/uiListsApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";

export default class Example extends LightningElement {
  @wire(getListPreferences, {
    objectApiName: ACCOUNT_OBJECT,
    listViewApiName: ‘AllAccounts’
  })
  propertyOrFunction;
}
```

## User Interface API Resource

```html
GET /ui-api/list-preferences/${objectApiName}/${listViewApiName}
```

See [Get List View Preferences](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_list_preferences_get.htm).

## Parameters

| Parameter Name    | Type   | Description                                                                                                                                                                             | Required?                               |
| ----------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `objectApiName`   | String | The API name of a [supported object](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started_supported_objects.htm#ui_api_get_started_supported_objects). | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `listViewApiName` | String | The API name of a list view, such as `AllAccounts`.                                                                                                                                     | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

Read the data that's returned by the wire adapter using a property or function.

`propertyOrFunction`—A private property or function that receives the stream of data from the wire service.

- If a property is decorated with `@wire`, the results are returned to the property’s `data` property or `error` property.
- If a function is decorated with `@wire`, the results are returned in an object with a `data` property and an `error` property.


## Returns

- `data`–[List Preferences](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_list_preferences.htm)
- `error`–[FetchResponse](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)

## Usage

This code example fetches the preferences for a list view and displays the column widths for each displayed column.


```html
<!-- wireGetListPreferences.html -->
<template>
   <lightning-card title="wireGetListPreferences">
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
// wireGetListPreferences.js
import { LightningElement, wire } from "lwc";
import { getListPreferences } from "lightning/uiListsApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";

export default class GetListPrefs extends LightningElement {
  error;
  columnWidths;
  @wire(getListPreferences, {
    objectApiName: ACCOUNT_OBJECT.objectApiName,
    listViewApiName: "AllAccounts",
  })
  listPrefs({ error, data }) {
    if (data) {
      this.columnWidths = Object.entries(data.columnWidths);
      this.error = undefined;
      debugger;
    } else if (error) {
      this.error = error;
      this.columnWidths = undefined;
      debugger;
    }
  }
}
```

**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/lwc/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)
- [Salesforce Objects Supported by lightning/ui\*Api Modules](https://developer.salesforce.com/docs/platform/lwc/guide/reference-supported-objects.md)
