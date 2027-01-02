---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 330e74d175799d503d0bba1e669815441641e2a268b3831af4244bf0e0e72d79
title: getRelatedListRecords
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-related-list-records.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-related-list-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38527ffe3ef29c8a83a2fce61f7839d03b820cbd1d0a3a200f2ffbe288665e00
products:
  - Salesforce Platform
---
# `getRelatedListRecords`

Use this wire adapter to get `RelatedList` records. [Related lists](https://help.salesforce.com/s/articleView?id=xcloud.basics_understanding_related_lists_parent.htm) display details and links to records that are associated with a specific record. For example, an account can have related lists for contacts, cases, notes, or even files.

## Syntax

```javascript
import { LightningElement, wire } from 'lwc';
import { getRelatedListRecords } from 'lightning/uiRelatedListApi';

export default class LdsGetRelatedListRecords extends LightningElement {
  @wire(getRelatedListRecords, {
    parentRecordId: '001RM000003UNu6YAG',
    relatedListId: 'Contacts',
    fields: ['Contact.Name','Contact.Id'],
    sortBy: ['Contact.Name']
  })
}
```

## User Interface API Resource

```html
POST /ui-api/related-list-records/${parentRecordId}/${relatedListId}
```

See [Get Related List Records with a Request Body](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_related_list_records_get.htm).

**tip:** The [/ui-api/related-list-info/\${parentObjectApiName}](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_related_list_object.htm) resource returns related lists for an object, including the `relatedListId` values.

## Parameters

| Parameter Name   | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Required?                                  |
| ---------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `parentRecordId` | String   | The ID of the parent record that you want to get related lists for, like an Account ID.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `relatedListId`  | String   | The API name of a related list or child relationship, like `Contacts`, `Opportunities`, or `Cases`. To provide an API name of a related list custom object, use the `Custom_Objects__r` format, where `Custom_Objects` is the plural form of your custom object name, and `__r` is the related list suffix. For more information on retrieving all related lists for an object or custom object, see [`RelatedListDefinition`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_relatedlistdefinition.htm). | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `fields`         | String[] | The API names of the related list’s column fields. To use a standard field on a custom object, use the `Custom_Object__c.FieldName` format. To use a custom field on a custom object, use the `Custom_Object__c.FieldName__c` format.                                                                                                                                                                                                                                                                                                                                  |                                            |
| `optionalFields` | String[] | The API names of additional fields in the related list.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |                                            |
| `pageSize`       | Number   | The number of list records to return per page. The default value is 50. Enter a value between 1 and 1999.                                                                                                                                                                                                                                                                                                                                                                                                                                                              |                                            |
| `sortBy`         | String[] | An array of field API names to sort the related list by. Accepts only one value per request.                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |                                            |
| `where`          | String   | The filter to apply to related list records. [Semi-joins and anti-joins filters](https://developer.salesforce.com/docs/platform/graphql/guide/filter-joins.html) are currently not supported. For example, passing in a query using `inq` results in a Malformed Join Input Object error.                                                                                                                                                                                                                                                                              |                                            |

## Returns

- `data`—[Related List Record Collection](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_related_list_record_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)

## Usage

This code example fetches the related list records by parent ID and related list object, then iterates through the list of records.


```html
<!-- wireGetRelatedListRecords.html -->
<template>
  <lightning-card title="wireGetRelatedListRecords">
    <template lwc:if={records}>
      <div class="slds-m-around_medium">
        <template for:each={records} for:item="rec">
          <p key={rec.fields.Id.value}>{rec.fields.Name.value}</p>
        </template>
      </div>
    </template>
  </lightning-card>
</template>
```


```javascript
// wireGetRelatedListRecords.js
import { LightningElement, wire } from 'lwc';
import { getRelatedListRecords } from 'lightning/uiRelatedListApi';
export default class WireGetRelatedListRecords extends LightningElement {
  error;
  records;
  @wire(getRelatedListRecords, {
    parentRecordId: '001RM000003UNu6YAG',
    relatedListId: 'Contacts',
    fields: ['Contact.Id', 'Contact.Name'],
    where: '{ Name: { like: "Bob%" }}',
  })
  listInfo({ error, data }) {
    if (data) {
      this.records = data.records;
      this.error = undefined;
    } else if (error) {
      this.error = error;
      this.records = undefined;
    }
  }
}
```

**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/data/data-error.md)
- [Salesforce Objects Supported by lightning/ui\*Api Modules](https://developer.salesforce.com/docs/platform/lwc/reference-supported-objects.md)
