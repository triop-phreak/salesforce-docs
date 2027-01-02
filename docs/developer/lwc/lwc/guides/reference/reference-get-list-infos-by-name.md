---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c437ead33ec162ad1cc6d3fa3572227c9c861ffb61aa61f37e1564e8120250fa
title: getListInfosByName
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-get-list-infos-by-name.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-get-list-infos-by-name.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d29321e358e2f198c2033055c3b408cfed4c5c377c6b45bcb23e9f29b1d0def9
products:
  - Salesforce Platform
---
# `getListInfosByName`

Use this wire adapter to get the metadata for a batch of list views.

## Syntax

```javascript
import { getListInfosByName } from "lightning/uiListsApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";

export default class KeywordResults extends LightningElement {
  @wire(getListInfosByName, {
    names: ["Account.AllAccounts"],
  })
  getListInfosByNameWire({ data }) {
    if (data && data.results) {
      this.listInfos = data.results.map(({ result }) => result);
    }
  }
}
```

## User Interface API Resource

```html
GET /ui-api/list-info/batch?names=Account.AllAccounts,Contact.AllContacts
```

See [Get a Batch of List View Metadata](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_list_views_md_batch.htm).

## Parameters

| Parameter Name | Type     | Description                                                                                                                                                                 | Required?                               |
| -------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `names`        | String[] | An array of comma-separated strings of list view names. A list view name starts with an entity name, a dot, and then the name of the list view, like `Account.AllAccounts`. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

Read the data that's returned by the wire adapter using a property or function.

`propertyOrFunction`—A private property or function that receives the stream of data from the wire service.

- If a property is decorated with `@wire`, the results are returned to the property’s `data` property or `error` property.
- If a function is decorated with `@wire`, the results are returned in an object with a `data` property and an `error` property.


## Returns

- A `results` object with [Simplified Batch Results](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_batch_results_simplified.htm) and [status codes](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_errors.htm).
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)

## Usage

This code example fetches the list information by API name, then iterates through the list of display columns in the list information.

**note:** To retrieve metadata for a single list view, use [getListInfoByName](https://developer.salesforce.com/docs/platform/lwc/guide/reference-get-list-info-by-name.md) instead.


```html
<!-- wireListInfosByName.html -->
<template>
    <lightning-card title="wireListInfosByName">
        <template for:each={listInfos} for:item="listInfo">           
            <div class="slds-m-around_medium" key={listInfo.id}>
                <header>{listInfo.listViewApiName}</header>
                <template for:each={listInfo.displayColumns} for:item="col">
                    <p key={col.fieldApiName}>
                      {col.fieldApiName} : {col.label}                     
                    </p>
                </template>     
            </div>
        </template>
    </lightning-card>
</template>
```

```javascript
// wireListInfosByName.js
import { LightningElement, wire } from "lwc";
import { getListInfosByName } from "lightning/uiListsApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";
export default class WireListInfosByName extends LightningElement {
  listInfos;
  @wire(getListInfosByName, {
    names: ["${ACCOUNT_OBJECT.objectApiName}.AllAccounts"],
  })
  listInfo({ error, data }) {
    if (data) {
      this.listInfos = data.results.map(({ result }) => result);
    }
  }
}
```
