---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbb0ffd69937e65299231cbb6f681871b507996510525fa80b3db67e9d21a577
title: lightning/stateManagerRelatedListRecords
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/state-managers/reference-state-manager-related-list-records.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-manager-related-list-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8babec3c53d5a6e650a9445fe76260924ca304b3f982445a0531a663232bcbeb
products:
  - Salesforce Platform
---
# `lightning/stateManagerRelatedListRecords`

This state manager gets `RelatedList` records. [Related lists](https://help.salesforce.com/s/articleView?id=xcloud.basics_understanding_related_lists_parent.htm) display details and links to records that are associated with a specific record. For example, an account can have related lists for contacts, cases, notes, or even files.

## Syntax

Related list records depend on the parent record ID and related list ID. All other parameters are optional.

```javascript
import { LightningElement } from 'lwc';
import smRelatedListRecords from "lightning/stateManagerRelatedListRecords";

export default class Example extends LightningElement {

  const myRelatedListRecords = smRelatedListRecords({
    parentRecordId: string,
    relatedListId: string,
    fields?: string[],
    optionalFields?: string[],
    pageSize?: number,
    sortBy?: string[],
    where?: string
  });
}
```

### Configuration Functions

- `setConfig()`
  - : Provide the entire configuration as an object. This function is equivalent to the factory function when you create the state manager.
- `setParentRecordId()`
  - : Set the ID of the parent record that you want to get related lists for, like an Account ID.
- `setRelatedListId()`

  - : Set the API name of a related list or child relationship, like Contacts, Opportunities, or Cases.

    To provide an API name of a related list custom object, use the `Custom_Objects__r` format, where `Custom_Objects` is the plural form of your custom object name, and `__r` is the related list suffix. For more information on retrieving all related lists for an object or custom object, see [`RelatedListDefinition`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_relatedlistdefinition.htm).

- `setFields()`
  - : Set the API names of the related list’s column fields.
    To use a standard field on a custom object, use the `Custom_Object__c.FieldName` format. To use a custom field on a custom object, use the `Custom_Object__c.FieldName__c` format.
- `setOptionalFields()`
  - : Set the API names of additional fields in the related list.
- `setPageSize()`
  - : Set the number of list records to return per page. The default value is 50. Enter a value between 1 and 1999.
- `setSortBy()`
  - : Set the array of field API names to sort the related list by. Accepts only one value per request.
- `setWhere()`
  - : Set filter to apply to related list records. [Semi-joins and anti-joins filters](https://developer.salesforce.com/docs/platform/graphql/guide/filter-joins.html) are currently not supported. For example, passing in a query using `inq` results in a Malformed Join Input Object error.
- `refresh()`
  - : Re-fetch the related list records from the server. Returns a `Promise<void>`. See [Refresh Action](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-use.md#refresh-action) for behavior details.

### State Manager Properties

- `status`
  - : The current status of the state manager. See [`status`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-use.md#standard-properties) for details.
- `data`
  - : When `status` is "loaded", a [`Related List Record Collection`](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_related_list_record_collection.htm).
- `error`
  - : When `status` is "error", this property contains details. See [`error`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-use.md#standard-properties) for details.

**See Also**

- [getRelatedListRecords](https://developer.salesforce.com/docs/platform/lwc/wire-adapters/reference-wire-adapters-get-related-list-records.md) wire adapter
- _User Interface API Developer Guide:_ [Get Related List Records with a Request Body](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_related_list_records_get.htm)
