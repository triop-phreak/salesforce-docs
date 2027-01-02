---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32de0a454f76b178e91511b5e1f6c902142aa462dc4cadad0ea817669ab4ac25
title: getRelatedListRecordsBatch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-related-list-records-batch.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-related-list-records-batch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4b66f1b9183f3770bfb32705afe3f1f07f16fbaae0a5cdf78efc280daf8c074
products:
  - Salesforce Platform
---
# `getRelatedListRecordsBatch`

Use this wire adapter to get records for a batch of `RelatedLists`.

## Syntax

```javascript
import { LightningElement, wire } from 'lwc';
import { getRelatedListRecordsBatch } from 'lightning/uiRelatedListApi';

export default class LdsGetRelatedListRecordsBatch extends LightningElement {
  @wire(getRelatedListRecordsBatch, {
    parentRecordId: '001RM000003UNu6YAG',
    relatedListParameters: [
      {
        relatedListId: 'Contacts',
        fields: ['Contact.Name','Contact.Id'],
        sortBy: ['Contact.Name']
      },
      {
        relatedListId: 'Opportunities',
        fields: ['Opportunity.Name', 'Opportunity.Amount'],
        sortBy: ['Opportunity.Amount'],
        where: "{ and: [{ Name: { like: \"ACME%\" }}] }"
      }
    ]
  })
}
```

## User Interface API Resource

```html
POST /ui-api/related-list-records/batch/${parentRecordId}
```

See [Get a Batch of Related List Records with a Request Body](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_related_list_records_batch_get.htm).

## Parameters

| Parameter Name          | Type   | Description                                                                             | Required?                                  |
| ----------------------- | ------ | --------------------------------------------------------------------------------------- | ------------------------------------------ |
| `parentRecordId`        | String | The ID of the parent record that you want to get related lists for, like an Account ID. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `relatedListParameters` | Object | An array of related list parameter collections.                                         | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

`relatedListParameters` has several properties.

| `relatedListParameters` Property | Type     | Description                                                                                  | Required?                                  |
| -------------------------------- | -------- | -------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `relatedListId`                  | String   | The API name of a related list object, like Contacts, Opportunities, or Cases.               | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `fields`                         | String[] | The API names of the related list’s column fields.                                           |                                            |
| `optionalFields`                 | String[] | The API names of additional fields in the related list.                                      |                                            |
| `pageSize`                       | Number   | The number of list records to return per page.                                               |                                            |
| `sortBy`                         | String[] | An array of field API names to sort the related list by. Accepts only one value per request. |                                            |
| `where`                          | String   | The filter to apply to related list records, in GraphQL syntax.                              |                                            |

## Returns

- `data`—[Simplified Batch Results](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_batch_results_simplified.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)

## Usage

This code example fetches a batch of related list records by parent ID and multiple related list objects, then iterates through the list of records.


```html
<!-- wireGetRelatedListRecordsBatch.html -->
<template>
  <template for:each={results} for:item="result">
    <lightning-card
      key={result.result.listReference.relatedListId}
      title={result.result.listReference.relatedListId}>
      <template lwc:if={result.result.count}>
        <div class="slds-m-around_medium">
          <template for:each={result.result.records} for:item="rec">
            <p key={rec.fields.Name.value}>{rec.fields.Name.value}</p>
          </template>
        </div>
      </template>
    </lightning-card>
  </template>
</template>
```

```javascript
// wireGetRelatedListRecordsBatch.js
import { LightningElement, wire } from "lwc";
import { getRelatedListRecordsBatch } from "lightning/uiRelatedListApi";
export default class WireGetRelatedListRecordsBatch extends LightningElement {
  error;
  results;
  @wire(getRelatedListRecordsBatch, {
    parentRecordId: "001RM000003UNu6YAG",
    relatedListParameters: [
      {
        relatedListId: "Contacts",
        fields: ["Contact.Name", "Contact.Id"],
        sortBy: ["Contact.Name"],
      },
      {
        relatedListId: "Opportunities",
        fields: ["Opportunity.Name", "Opportunity.Amount"],
        sortBy: ["Opportunity.Amount"],
      },
    ],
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
