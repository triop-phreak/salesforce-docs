---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa2483917d76132e2c721848e7b2c5f45ee43de031ded2f81d19f3f4f15ffac6
title: getRelatedListInfoBatch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-related-list-info-batch.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-related-list-info-batch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7e006307d01ded8dc08c8d1b7dc2335cd37c228cc1dfc959d06215b66a3c1fd
products:
  - Salesforce Platform
---
# `getRelatedListInfoBatch`

Use this wire adapter to get the metadata for a batch of `RelatedLists`.

## Syntax

```javascript
import { LightningElement, wire } from 'lwc';
import { getRelatedListInfoBatch } from 'lightning/uiRelatedListApi';
import ACCOUNT_OBJECT from '@salesforce/schema/Account';

export default class LdsGetRelatedListInfoBatch extends LightningElement {
  @wire(getRelatedListInfoBatch, {
    parentObjectApiName: ACCOUNT_OBJECT.objectApiName,
    relatedListNames: ['Contacts', 'Opportunities'],
  })
}
```

## User Interface API Resource

```html
GET /ui-api/related-list-info/batch/${parentObjectApiName}/${relatedListIds}
```

See [Get a Batch of Related List Metadata](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_related_list_info_batch.htm).

## Parameters

| Parameter Name        | Type     | Description                                                                                                                                                                                                                                                              | Required?                                  |
| --------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| `parentObjectApiName` | String   | The API name of a parent object that you want to get related lists for, like an Account.                                                                                                                                                                                 | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `relatedListNames`    | String[] | An array of comma-separated strings that contain the API names of supported related lists for the parent object such as Contacts, Opportunities, or Cases. **In the wire adapter code, `relatedListNames` maps to `relatedListIds` in the User Interface API resource.** | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `recordTypeId`        | String   | The ID of the parent record type. If not provided, the default record type is used.                                                                                                                                                                                      |                                            |

## Returns

- `data`—[Simplified Batch Results](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_batch_results_simplified.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)

## Usage

This code example fetches the metadata for the Contacts and Opportunities related lists in the Account object, then iterates through the list of display columns.


```html
<!-- wireGetRelatedListInfoBatch.html -->
<template>
  <template lwc:if={results}>
    <div class="slds-m-around_medium">
      <template for:each={results} for:item="result">
        <lightning-card key={result.result.fieldApiName} title={result.result.label}>
          <template for:each={result.result.displayColumns} for:item="col">
            <p key={col.fieldApiName}>{col.label}</p>
          </template>
        </lightning-card>
      </template>
    </div>
  </template>
</template>
```

```javascript
// wireGetRelatedListInfoBatch.js
import { LightningElement, wire } from "lwc";
import { getRelatedListInfoBatch } from "lightning/uiRelatedListApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";

export default class WireGetRelatedListInfoBatch extends LightningElement {
  error;
  results;
  @wire(getRelatedListInfoBatch, {
    parentObjectApiName: ACCOUNT_OBJECT.objectApiName,
    relatedListNames: ["Contacts", "Opportunities"],
  })
  listInfo({ error, data }) {
    if (data) {
      this.results = data.results;
      this.error = undefined;
    } else if (error) {
      this.error = error;
      this.results = undefined;
    }
  }
}
```

**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/data/data-error.md)
- [Salesforce Objects Supported by lightning/ui\*Api Modules](https://developer.salesforce.com/docs/platform/lwc/reference-supported-objects.md)
