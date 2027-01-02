---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 630fafc682b9ab2049f1405e0af8e3621234a745282332332c1f7fa96c90a0b6
title: getRelatedListInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-related-list-info.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-related-list-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0fb0de88846f56287cc99b2946ecb798f7c14dac611282cb5f478283a7bc37f0
products:
  - Salesforce Platform
---
# `getRelatedListInfo`

Use this wire adapter to get the metadata for `RelatedList`.

## Syntax

```javascript
import { LightningElement, wire } from 'lwc';
import { getRelatedListInfo } from 'lightning/uiRelatedListApi';
import ACCOUNT_OBJECT from '@salesforce/schema/Account';

export default class LdsGetRelatedListInfo extends LightningElement {
  @wire(getRelatedListInfo, {
      parentObjectApiName: ACCOUNT_OBJECT.objectApiName,
      relatedListId: 'Contacts',
      recordTypeId: '012000000000000AAA', //optional
      fields: ['Contact.Name', 'Contact.Id'], //optional
      optionalFields: ['Contact.OptionalField'], //optional
      restrictColumnsToLayout: false //optional
  })
}
```

## User Interface API Resource

```html
GET /ui-api/related-list-info/${parentObjectApiName}/${relatedListId}
```

See [Get Related List Metadata](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_related_list_info_md.htm).

## Parameters

| Parameter Name            | Type             | Description                                                                                                                                                                                                                                                                                                               | Required?                                  |
| ------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `parentObjectApiName`     | String           | The API name of a parent object that you want to get related lists for, like an Account.                                                                                                                                                                                                                                  | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `relatedListId`           | String           | The API name of a related list object such as Contacts, Opportunities, or Cases.                                                                                                                                                                                                                                          | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `recordTypeId`            | String           | The ID of the parent record type. If not provided, the default record type is used.                                                                                                                                                                                                                                       |                                            |
| `fields`                  | Array of Strings | The API names of the related list’s fields to query. If the context user doesn’t have access to a field, or if the field doesn’t exist, an error is returned. If you’re not sure whether the context user has access to a field and you don’t want the request to fail if they don’t, use the `optionalFields` parameter. |                                            |
| `optionalFields`          | Array of Strings | The API names of additional fields in the related list to query. If a field is accessible to the context user, it’s included in the response. If a field isn’t accessible to the context user, it isn’t included in the response, but it doesn’t cause an error.                                                          |                                            |
| `restrictColumnsToLayout` | Boolean          | Indicates whether to retrieve metadata for only the list columns in the page layout (true) or all columns (false). The default value is true. To further filter columns, use `restrictColumnsToLayout` with `fields` and `optionalFields`.                                                                                |                                            |

## Returns

- `data`—[Related List Info](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_related_list_metadata.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)

## Usage

This code example fetches the metadata for the Contacts related list in the Account object, then iterates through the list of display columns.


```html
<!-- wireGetRelatedListInfo.html -->
<template>
  <lightning-card title="wireGetRelatedListInfo">
    <template lwc:if={displayColumns}>
      <div class="slds-m-around_medium">
        <template for:each={displayColumns} for:item="col">
          <p key={col.fieldApiName}>{col.label}</p>
        </template>
      </div>
    </template>
  </lightning-card>
</template>
```

```javascript
// wireGetRelatedListInfo.js
import { LightningElement, wire } from "lwc";
import { getRelatedListInfo } from "lightning/uiRelatedListApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";

export default class WireGetRelatedListInfo extends LightningElement {
  error;
  displayColumns;
  @wire(getRelatedListInfo, {
    parentObjectApiName: ACCOUNT_OBJECT.objectApiName,
    relatedListId: "Contacts",
    recordTypeId: "012000000000000AAA", // optional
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

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/data/data-error.md)
- [Salesforce Objects Supported by lightning/ui\*Api Modules](https://developer.salesforce.com/docs/platform/lwc/reference-supported-objects.md)
