---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff4d5ae48b5669aead5121d7ca51ded6d5bc21300fd742cb73f8a3b743360905
title: ActionableListFilterCondition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-segmentation/sforce-api-objects-actionablelistfiltercondition.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-actionablelistfiltercondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 269e433b4e6c4f383acc99fd099ce3302b3c313ba0365182de1f0de608169bd2
products:
  - Industry Solutions
---

# ActionableListFilterCondition

Represents the filter condition for including or excluding data from the dataset associated with the actionable list. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionableListDatasetColumnId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The dataset column associated with the actionable list filter condition.

  This field is a relationship field.

- **Relationship Name**: ActionableListDatasetColumn
- **Relationship Type**: Lookup
- **Refers To**: ActionableListDatasetColumn

### ActionableListFilterCritId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The filter criteria associated with the individual filter condition.

  This field is a relationship field.

- **Relationship Name**: ActionableListFilterCrit
- **Relationship Type**: Lookup
- **Refers To**: ActionableListFilterCriteria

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
- **Description**: The auto-assigned number that identifies the actionable list filter condition record.

### Operator

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The operator used in the filter condition.
- **Possible values**:

  - `contains`
  - `equals`
  - `greaterThan`
  - `greaterThanOrEquals`
  - `isNotNull`
  - `isNull`
  - `lessThan`
  - `lessThanOrEquals`
  - `notEquals`

### SequenceNumber

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The sequential number assigned to the filter condition.

### SourceColumnApiName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The API name of the column in the source dataset associated with the actionable list.

### Value

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The value in the filter condition.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ActionableListFilterConditionChangeEvent](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [ActionableListFilterConditionFeed](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [ActionableListFilterConditionHistory](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [ActionableListFilterConditionOwnerSharingRule](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [ActionableListFilterConditionShare](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
