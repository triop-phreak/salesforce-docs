---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69834d399a0836c5857f5dbc2e80b9b39512be015f2c3e9994d5658eb5297e11
title: getRelatedListsInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-related-lists-info.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-related-lists-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6c27958c658b34f9f465a2ab2b8b960d25dccfa6b2cc017bf6e09245acb6e69
products:
  - Salesforce Platform
---
# `getRelatedListsInfo`

Use this wire adapter to get the metadata for `RelatedLists` in an object’s default layout.

## Syntax

```javascript
import { LightningElement, api, wire, track } from 'lwc';
import { getRelatedListsInfo } from 'lightning/uiRelatedListApi';
import ACCOUNT_OBJECT from '@salesforce/schema/Account';

export default class LdsGetRelatedListsInfo extends LightningElement {
  @wire(getRelatedListsInfo, {
    parentObjectApiName: ACCOUNT_OBJECT.objectApiName,
    recordTypeId: '012000000000000AAA'// optional
  })
}
```

## User Interface API Resource

```html
GET /ui-api/related-list-info/${parentObjectApiName}
```

See [Get Related Lists Info](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_related_list_object.htm).

## Parameters

| Parameter Name        | Type   | Description                                                                              | Required?                                  |
| --------------------- | ------ | ---------------------------------------------------------------------------------------- | ------------------------------------------ |
| `parentObjectApiName` | String | The API name of a parent object that you want to get related lists for, like an Account. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `recordTypeId`        | String | The ID of the parent record type.                                                        |                                            |

## Returns

- `data`—[Related List Summary Collection](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_related_list_summary_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)

## Usage

This code example fetches the related lists info by API name of the parent object, then iterates through the related lists.


```html
<!-- wireGetRelatedListsInfo.html -->
<template>
  <lightning-card title="wireGetRelatedListsInfo">
    <template lwc:if={relatedLists}>
      <div class="slds-m-around_medium">
        <template for:each={relatedLists} for:item="relatedList">
          <p key={relatedList.label}>{relatedList.label}</p>
        </template>
      </div>
    </template>
  </lightning-card>
</template>
```

```javascript
// wireGetRelatedListsInfo.js
import { LightningElement, wire } from "lwc";
import { getRelatedListsInfo } from "lightning/uiRelatedListApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";

export default class WireGetRelatedListsInfo extends LightningElement {
  error;
  relatedLists;
  @wire(getRelatedListsInfo, {
    parentObjectApiName: ACCOUNT_OBJECT.objectApiName,
    recordTypeId: "012000000000000AAA", //optional
  })
  listInfo({ error, data }) {
    if (data) {
      this.relatedLists = data.relatedLists;
      this.error = undefined;
    } else if (error) {
      this.error = error;
      this.relatedLists = undefined;
    }
  }
}
```

**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/data/data-error.md)
- [Salesforce Objects Supported by lightning/ui\*Api Modules](https://developer.salesforce.com/docs/platform/lwc/reference-supported-objects.md)
