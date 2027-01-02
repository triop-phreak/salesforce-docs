---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 336cc57550424f2f8d378106d8965a04b6d951628b867055ae8d38d847b1a966
title: getRelatedListCount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-related-list-count.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-related-list-count.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8acde4d05552cef050c2127ed67110fe0f2dfd0f56b8ba3c40821a7e09590ae
products:
  - Salesforce Platform
---
# `getRelatedListCount`

Use this wire adapter to get the `RelatedList` record count.

## Syntax

```javascript
import { LightningElement, wire } from 'lwc';
import { getRelatedListCount } from 'lightning/uiRelatedListApi';

export default class LdsGetRelatedListCount extends LightningElement {
  @wire(getRelatedListCount, {
      parentRecordId: '001RM000003UNu6YAG',
      relatedListId: 'Contacts',
  })
}
```

## User Interface API Resource

```html
GET /ui-api/related-list-count/${parentRecordId}/${relatedListId}
```

See [Get Related List Record Count](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_related_list_count.htm).

## Parameters

| Parameter Name   | Type   | Description                                                                             | Required?                                  |
| ---------------- | ------ | --------------------------------------------------------------------------------------- | ------------------------------------------ |
| `parentRecordId` | String | The ID of the parent record that you want to get related lists for, like an Account ID. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `relatedListId`  | String | The API name of a related list object such as Contacts, Opportunities, or Cases.        | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `maxCount`       | Number | The maximum number of records to return. The default value is 20.                       |                                            |

## Returns

- `data`—[Related List Record Count](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_related_list_record_count.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)

## Usage

This code example fetches the record count for a related list.


```html
<!-- wireGetRelatedListCount.html -->
<template>
  <lightning-card title="wireGetRelatedListCount">
    <template lwc:if={responseData}>
      <div class="slds-m-around_medium">
        <p key={responseData.count}>{responseData.count} : {responseData.hasMore}</p>
      </div>
    </template>
  </lightning-card>
</template>
```

```javascript
// wireGetRelatedListCount.js
import { LightningElement, wire } from "lwc";
import { getRelatedListCount } from "lightning/uiRelatedListApi";
export default class WireGetRelatedListCount extends LightningElement {
  error;
  responseData;
  @wire(getRelatedListCount, {
    parentRecordId: "001RM000003UNu6YAG",
    relatedListId: "Contacts",
  })
  listInfo({ error, data }) {
    if (data) {
      this.responseData = data;
      this.error = undefined;
    } else if (error) {
      this.error = error;
      this.responseData = undefined;
    }
  }
}
```

**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/data/data-error.md)
- [Salesforce Objects Supported by lightning/ui\*Api Modules](https://developer.salesforce.com/docs/platform/lwc/reference-supported-objects.md)
