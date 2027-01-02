---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 939b3cd0f96463057868c21075d41995e9cee7d2eb7c8a0c4fd11fb289a400a5
title: getListRecordsByName
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-get-list-records-by-name.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-get-list-records-by-name.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f95ebe1a8899acf9b032be242f18f28a88a72a1f0a87c66063f5d92f8598f11
products:
  - Salesforce Platform
---
# `getListRecordsByName`

Use this wire adapter to get record data for a list view.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getListRecordsByName } from "lightning/uiListsApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";

export default class Example extends LightningElement {
  @wire(getListRecordsByName, {
    objectApiName: ACCOUNT_OBJECT,
    listViewApiName: "AllAccounts",
    fields: ["Account.Name", "Account.Id"],
    sortBy: ["Account.Name"],
  })
  propertyOrFunction;
}
```

## User Interface API Resource

```html
POST /ui-api/list-records/${objectApiName}/${listViewApiName}
```

See [Get List View Records](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_list_view_records_post.htm).

## Parameters

| Parameter Name    | Type     | Description                                                                                                                                                                                                                                                                                                         | Required?                               |
| ----------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `objectApiName`   | String   | The API name of a [supported object](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started_supported_objects.htm#ui_api_get_started_supported_objects).                                                                                                                             | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `listViewApiName` | String   | The API name of a list view, such as `AllAccounts`.                                                                                                                                                                                                                                                                 | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `fields`          | String[] | Additional fields queried for the records returned. These fields don’t create visible columns. If the field isn’t available to the user, an error occurs.                                                                                                                                                           |                                         |
| `optionalFields`  | String[] | Additional fields queried for the records returned. These fields don’t create visible columns. If the field isn’t available to the user, no error occurs and the field isn’t included in the records.                                                                                                               |                                         |
| `pageSize`        | Integer  | The number of list records viewed at one time. The default value is 50. Valid values are 1—2000.                                                                                                                                                                                                                    |                                         |
| `searchTerm`      | String   | A search term to filter the results. Wildcards are supported.                                                                                                                                                                                                                                                       |                                         |
| `sortBy`          | String   | The API name of the field the list view is sorted by. If the name is preceded with `-`, the sort order is descending. For example, `Name` sorts by name in ascending order, and `-CreatedDate` sorts by the created date in descending order. This parameter accepts only one value per request.                    |                                         |
| `where`           | String   | The filter applied to returned records, in GraphQL syntax. For example, `{ and: [ { StageName: { eq: "Prospecting" } }, { Account: { Name: { eq: "Dickenson plc" } } } ] }` filters an Opportunity related list to show only opportunities in the Prospecting stage that are linked to the "Dickenson plc" account. |                                         |
| `pageToken`       | Integer  | A token that represents the page offset. To indicate where the page starts, use this value with the `pageSize` parameter. The maximum offset is 2000 and the default is 0.                                                                                                                                          |                                         |

Read the data that's returned by the wire adapter using a property or function.

`propertyOrFunction`—A private property or function that receives the stream of data from the wire service.

- If a property is decorated with `@wire`, the results are returned to the property’s `data` property or `error` property.
- If a function is decorated with `@wire`, the results are returned in an object with a `data` property and an `error` property.


## Returns

- `data`–[List Record Collection](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_list_record_collection.htm)
- `error`–[FetchResponse](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)

## Usage

This code example fetches list view records by API name then iterates through the list of records.
The `handleNextPage` click handler returns the next set of record names.


```html
<!-- wireGetListRecordsByName.html -->
<template>
   <lightning-card title="wireGetListRecordsByName">
       <template lwc:if={records}>
           <div class="slds-m-around_medium">
               <template for:each={records} for:item="rec">
                   <p key={rec.fields.Id.value}>{rec.fields.Name.value}</p>
               </template>
               <lightning-button-icon icon-name="utility:chevronright"
                  variant="border-filled"
                  alternative-text="Next"
                  title="Settings"
                  onclick={handleNextPage}></lightning-button-icon>
           </div>
       </template>
   </lightning-card>
</template>
```

The JavaScript code displays 10 records at one time. Initialize `pageToken` so the wire adapter has a defined value to start with. If any reactive config property is `undefined`, the wire service doesn't provision data, and both `data` and `error` stay undefined. To handle pagination, use `pageToken` with the `pageSize` parameter. Get the next set of record names by assigning `nextPageToken` to `pageToken`. This value is incremented in steps of 10, as determined by the `pageSize` value.

**tip:** If your component returns undefined `data` and undefined `error`, check that every reactive parameter (any value prefixed with `$`) has an initial value on the class. A `$pageToken` reactive parameter needs a `pageToken = null;` class property. Otherwise, the config is incomplete and the wire never fires.

```javascript
// wireGetListRecordsByName.js
import { LightningElement, wire } from "lwc";
import { getListRecordsByName } from "lightning/uiListsApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";

export default class GetListRecords extends LightningElement {
  error;
  records;
  pageToken = null;
  nextPageToken = null;

  @wire(getListRecordsByName, {
    objectApiName: ACCOUNT_OBJECT.objectApiName,
    listViewApiName: "AllAccounts",
    fields: ["Account.Id", "Account.Name"],
    sortBy: ["Account.Name"],
    pageSize: 10,
    pageToken: "$pageToken",
  })
  listRecords({ error, data }) {
    if (data) {
      this.records = data.records;
      this.nextPageToken = data?.nextPageToken;
      this.error = undefined;
    } else if (error) {
      this.error = error;
    }
  }

  handleNextPage(event) {
    event.stopPropagation();
    if (this.nextPageToken) {
      this.pageToken = this.nextPageToken;
    }
  }
}
```

Similarly, you can also handle backward pagination by using the `previousPageToken` property that's returned by the `getListRecordsByName` wire adapter.
For more information, see [List Record Collection](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_list_record_collection.htm).

**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/lwc/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)
- [Salesforce Objects Supported by lightning/ui\*Api Modules](https://developer.salesforce.com/docs/platform/lwc/guide/reference-supported-objects.md)
