---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4683ad7ce375f1c98f60b043de0ef45905278d12fe4652be587f029a5352962
title: ActionableListColumn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-segmentation/sforce-api-objects-actionablelistcolumn.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-actionablelistcolumn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ed687bcdd322825fe03553567cdb90f99052dac76d3981ac4244c1006fd1766
products:
  - Industry Solutions
---

# ActionableListColumn

Represents information about the columns in an actionable list. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionableListId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The actionable list that's associated with the column.

  This field is a relationship field.

- **Relationship Name**: ActionableList
- **Relationship Type**: Lookup
- **Refers To**: ActionableList

### DisplayOrder

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The order in which the actionable list dataset columns are displayed.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the actionable list column.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ActionableListColumnFeed](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [ActionableListColumnHistory](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
