---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9af556125467c13a9054ed5bd4a6167824cfe67742ed4aa75494ba08589de1c6
title: ActionableListDefFltrCrit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-segmentation/sforce-api-objects-actionablelistdeffltrcrit.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-actionablelistdeffltrcrit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4691e9daf9f4177e4533dff70f8169cf69af264e9f5162bd3034eebf251eaf25
products:
  - Industry Solutions
---

# ActionableListDefFltrCrit

Represents a logical expression containing filter conditions to include or exclude data from the dataset that's associated with the actionable list definition. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

## Fields

### ActionableListDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The actionable list definition associated with the filter criteria.

  This field is a relationship field.

- **Relationship Name**: ActionableListDefinition
- **Relationship Type**: Lookup
- **Refers To**: ActionableListDefinition

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The ISO code for any currency allowed by the organization. Available only for organizations with the multicurrency feature enabled.
- **Default value**: `USD`
- **Possible values**:

  - `INR`—Indian Rupee
  - `USD`—U.S. Dollar

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description of the actionable list definition filter criteria.

### FilterLogic

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The logical expression of the filter criteria in the text format.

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
- **Description**: Auto-assigned number that identifies the actionable list definition filter criteria record.

### SharingType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the sharing type for the filter criteria.
- **Possible values**:

  - `Private`
  - `Public`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ActionableListDefFltrCritChangeEvent](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [ActionableListDefFltrCritFeed](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [ActionableListDefFltrCritHistory](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [ActionableListDefFltrCritOwnerSharingRule](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [ActionableListDefFltrCritShare](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
