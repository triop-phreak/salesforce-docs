---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 078fb15a33b6dec5442257552e5c491dec6cc31e02fbb638acd1c6b17c7fb6bb
title: getListUi (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-get-list-ui.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-get-list-ui.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1ad30df05d3e37989e99952e56cf7729037b640fc3ce6c29bdb117f17551cc7
products:
  - Salesforce Platform
---
# `getListUi` (Deprecated)

Use this wire adapter to get the records and metadata for a list view.

**note:** As a deprecated feature, `getListUi` no longer updates and isn’t part of the “Services” under your Main Services Agreement with Salesforce. Use this feature at your sole discretion, and make your purchase decisions only on the basis of generally available products and features. Salesforce doesn’t guarantee general availability of this feature within any particular time frame or at all, and we can discontinue it at any time. `getListUi` is for evaluation purposes only, not for production use. It’s offered as is and isn’t supported, and Salesforce has no liability for any harm or damage arising out of or in connection with it. All restrictions, Salesforce reservation of rights, obligations concerning the Services, and terms for related Non-Salesforce Applications and Content apply equally to your use of this feature.

## Get list view records and metadata for a list view by API name

**note:** Use the [`getListInfoByName`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-get-list-info-by-name.md) wire adapter.

### Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getListUi } from "lightning/uiListApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";

export default class Example extends LightningElement {
  @wire(getListUi, { objectApiName: ACCOUNT_OBJECT, listViewApiName: "AllAccounts" })
  propertyOrFunction;
}
```

### User Interface API Resource

```html
GET /ui-api/list-ui/${objectApiName}/${listViewApiName}
```

See [Get List View Records and Metadata](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_list_views_records_md.htm).

### Parameters

- `objectApiName`—(Required) The API name of a [supported object](https://developer.salesforce.com/docs/platform/lwc/guide/reference-supported-objects.md).
- `listViewApiName`—(Required) The API name of a list view, such as `AllAccounts`.

Read the data that's returned by the wire adapter using a property or function.

`propertyOrFunction`—A private property or function that receives the stream of data from the wire service.

- If a property is decorated with `@wire`, the results are returned to the property’s `data` property or `error` property.
- If a function is decorated with `@wire`, the results are returned in an object with a `data` property and an `error` property.


You can also pass the parameters listed in this [Request Parameters table](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_list_views_records_md.htm#request_parameters). See an example in the **Usage** section.

### Returns

- `data`—[List UI](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_list_ui.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)

The records that are returned contain the fields specified by:

- The list view metadata, specified by `data.info.displayColumns`.
- The `fields` and `optionalFields` parameters.

  The underlying list view is controlled by the administrator so it may change. If a component requires fields, request them in the `fields` parameter. Don’t assume that specific fields will be returned unless you explicitly request them. If you’re not sure whether the context user has access to a field and you don’t want the request to fail if they don’t, use the optionalFields parameter.

- The object’s system fields, if the object has them, such as `CreatedDate`, `Id`, `LastModifiedById`, `LastModifiedDate`, and `SystemModstamp`.

### Usage

When iterating through the previous or next set of data, consider these guidelines:

- Use the `nextPageToken` and `previousPageToken` values.
- You can’t use `pageToken` values across sessions or across page refreshes. Persisting and reusing page tokens across page refreshes isn’t guaranteed to work.

This example displays 10 contact names from a list view and lets users click through the previous and next set of data.


```html
<!-- wireListViewToken.html -->
<template>
  <lightning-card title="WireListViewToken">
    <template lwc:if={records}>
      <div class="slds-m-around_medium">
        <template for:each={records} for:item="record">
          <p key={record.fields.Id.value}>{record.fields.Name.value}</p>
        </template>
      </div>
    </template>
    <div class="slds-grid">
      <div class="slds-m-around_medium">
        <lightning-button label="Previous" onclick={handlePreviousPage}></lightning-button>
      </div>
      <div class="slds-m-around_medium slds-col_bump-left">
        <lightning-button label="Next" onclick={handleNextPage}></lightning-button>
      </div>
    </div>
  </lightning-card>
</template>
```

When a user clicks the **Previous** and **Next** buttons, the `pageToken` parameter is updated to the `previousPageToken` and `nextPageToken` values from the data the wire service provisioned. Because `pageToken` is prepended with `$`, when its value changes the wire service provisions new data.

```javascript
// wireListViewToken.js
import { LightningElement, wire } from "lwc";
import { getListUi } from "lightning/uiListApi";

import CONTACT_OBJECT from "@salesforce/schema/Contact";
import NAME_FIELD from "@salesforce/schema/Contact.Name";

export default class WireListViewToken extends LightningElement {
  pageToken = null;
  nextPageToken = null;
  previousPageToken = null;
  records;
  error;

  @wire(getListUi, {
    objectApiName: CONTACT_OBJECT,
    listViewApiName: "All_Recipes_Contacts",
    sortBy: NAME_FIELD,
    pageSize: 10,
    pageToken: "$pageToken",
  })
  listView({ error, data }) {
    if (data) {
      this.records = data.records.records;
      this.error = undefined;
      this.nextPageToken = data.records.nextPageToken;
      this.previousPageToken = data.records.previousPageToken;
    } else if (error) {
      this.error = error;
      this.records = undefined;
    }
  }

  handleNextPage(e) {
    this.pageToken = this.nextPageToken;
  }

  handlePreviousPage(e) {
    this.pageToken = this.previousPageToken;
  }
}
```

## Example

The `wireListViewToken` example is based on the `wireListView` component in the [`lwc-recipes`](https://github.com/trailheadapps/lwc-recipes) GitHub repo.

## Get list view records and metadata for a list view by ID

Return list view records and metadata using the list view ID.

### Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getListUi } from "lightning/uiListApi";
export default class Example extends LightningElement {
  @wire(getListUi, { listViewId: "00BT0000001TONQMA4" })
  propertyOrFunction;
}
```

### User Interface API Resource

```html
GET /ui-api/list-ui/${listViewId}
```

See [Get List View Records and Metadata](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_list_views_records_md.htm).

### Parameters

- `listViewId`—(Required) The ID of a list view.

Read the data that's returned by the wire adapter using a property or function.

`propertyOrFunction`—A private property or function that receives the stream of data from the wire service.

- If a property is decorated with `@wire`, the results are returned to the property’s `data` property or `error` property.
- If a function is decorated with `@wire`, the results are returned in an object with a `data` property and an `error` property.


You can also pass the parameters listed in this [Request Parameters table](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_list_views_records_md.htm#request_parameters).

### Returns

- `data`—[List UI](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_list_ui.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)

The records that are returned contain the fields specified by:

- The list view metadata, specified by `data.info.displayColumns`.
- The `fields` and `optionalFields` parameters.

  The underlying list view is controlled by the administrator so it may change. If a component requires fields, request them in the `fields` parameter. Don’t assume that specific fields will be returned unless you explicitly request them. If you’re not sure whether the context user has access to a field and you don’t want the request to fail if they don’t, use the optionalFields parameter.

- The object’s system fields, if the object has them, such as `CreatedDate`, `Id`, `LastModifiedById`, `LastModifiedDate`, and `SystemModstamp`.


## Get list view records and metadata for an MRU list view by object

Returns record data for an object’s most recently used (MRU) list view.

### Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getListUi, MRU } from "lightning/uiListApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";

export default class Example extends LightningElement {
  @wire(getListUi, { objectApiName: ACCOUNT_OBJECT, listViewApiName: MRU })
  propertyOrFunction;
}
```

### User Interface API Resource

```html
GET /ui-api/mru-list-records/${objectApiName}
```

See [Get Most Recently Used List View Records](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_mru_list_views_records.htm).

### Parameters

- `objectApiName`—(Required) The API name of a [supported object](https://developer.salesforce.com/docs/platform/lwc/guide/reference-supported-objects.md).
- `listViewApiName`—(Required) The API name of the MRU list view.

Read the data that's returned by the wire adapter using a property or function.

`propertyOrFunction`—A private property or function that receives the stream of data from the wire service.

- If a property is decorated with `@wire`, the results are returned to the property’s `data` property or `error` property.
- If a function is decorated with `@wire`, the results are returned in an object with a `data` property and an `error` property.


You can also pass the parameters listed in this [Request Parameters table](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_mru_list_views_records_md.htm#request_parameters).

### Returns

- `data`—[MRU List UI Representation](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_mru_list_ui_representation.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)

The records that are returned contain the fields specified by:

- The list view metadata, specified by `data.info.displayColumns`.
- The `fields` and `optionalFields` parameters.

  The underlying list view is controlled by the administrator so it may change. If a component requires fields, request them in the `fields` parameter. Don’t assume that specific fields will be returned unless you explicitly request them. If you’re not sure whether the context user has access to a field and you don’t want the request to fail if they don’t, use the optionalFields parameter.

- The object’s system fields, if the object has them, such as `CreatedDate`, `Id`, `LastModifiedById`, `LastModifiedDate`, and `SystemModstamp`.


## Get list views for an object

Returns a collection of list views associated with an object.

### Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getListUi } from "lightning/uiListApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";

export default class Example extends LightningElement {
  @wire(getListUi, { objectApiName: ACCOUNT_OBJECT })
  propertyOrFunction;
}
```

### User Interface API Resource

```html
GET /ui-api/list-ui/${objectApiName}
```

See [Get List Views for an Object](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_list_views_object.htm).

### Parameters

- `objectApiName`—(Required) The API name of a [supported object](https://developer.salesforce.com/docs/platform/lwc/guide/reference-supported-objects.md).

Read the data that's returned by the wire adapter using a property or function.

`propertyOrFunction`—A private property or function that receives the stream of data from the wire service.

- If a property is decorated with `@wire`, the results are returned to the property’s `data` property or `error` property.
- If a function is decorated with `@wire`, the results are returned in an object with a `data` property and an `error` property.


You can also pass the parameters listed in this [Request Parameters table](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_list_views_object.htm#request_parameters).

### Returns

- `data`—[List View Summary Collection](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_list_view_summary_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)

The records that are returned contain the fields specified by:

- The list view metadata, specified by `data.info.displayColumns`.
- The `fields` and `optionalFields` parameters.

  The underlying list view is controlled by the administrator so it may change. If a component requires fields, request them in the `fields` parameter. Don’t assume that specific fields will be returned unless you explicitly request them. If you’re not sure whether the context user has access to a field and you don’t want the request to fail if they don’t, use the optionalFields parameter.

- The object’s system fields, if the object has them, such as `CreatedDate`, `Id`, `LastModifiedById`, `LastModifiedDate`, and `SystemModstamp`.


**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/lwc/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)
- [Salesforce Objects Supported by lightning/ui\*Api Modules](https://developer.salesforce.com/docs/platform/lwc/guide/reference-supported-objects.md)
- [getListInfoByName](https://developer.salesforce.com/docs/platform/lwc/guide/reference-get-list-info-by-name.md)
