---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 304b08eecfd555b647e666e965ed53cf783ce2c5511d1827958c6323b7cf0cb1
title: ActionableListDefFltrCond
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-segmentation/sforce-api-objects-actionablelistdeffltrcond.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-actionablelistdeffltrcond.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19202963e016f484ed23df82a506b5669c14d2da5f90daea52518d6a71d91806
products:
  - Industry Solutions
---

# ActionableListDefFltrCond

Represents the filter condition for including or excluding data from the dataset associated with the actionable list definition. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionableListDatasetColumnId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The actionable list dataset column associated with the actionable list filter condition.

  This field is a relationship field.

- **Relationship Name**: ActionableListDatasetColumn
- **Relationship Type**: Lookup
- **Refers To**: ActionableListDatasetColumn

### ActionableListDefFltrCritId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The filter criteria associated with the individual filter condition in the actionable list definition.

  This field is a relationship field.

- **Relationship Name**: ActionableListDefFltrCrit
- **Relationship Type**: Lookup
- **Refers To**: ActionableListDefFltrCrit

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The ISO code for any currency allowed by the organization. Available only for organizations with the multicurrency feature enabled.
- **Default value**: `USD`
- **Possible values**:

  - `INR`—Indian Rupee
  - `USD`—U.S. Dollar

### DataDomain

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The data domain that is mapped to the data type of the dataset column.
- **Possible values**:

  - `Dates`
  - `Dimensions`
  - `Measures`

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
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The auto-assigned number that identifies the actionable list definition filter condition record.

### Operator

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The operator used in the filter condition.
- **Possible values**:

  - `contains`
  - `equals`
  - `greaterThan`
  - `greaterThanOrEquals`
  - `in`
  - `isNotNull`
  - `isNull`
  - `lessThan`
  - `lessThanOrEquals`
  - `notEquals`
  - `notIn`

### SequenceNumber

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The sequential number assigned to the filter condition.

### SourceColumnApiName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort
- **Description**: The API name of the column in the source dataset associated with the actionable list definition.

### Value

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The value in the filter condition.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ActionableListDefFltrCondChangeEvent](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [ActionableListDefFltrCondFeed](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [ActionableListDefFltrCondHistory](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [ActionableListDefFltrCondOwnerSharingRule](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [ActionableListDefFltrCondShare](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
