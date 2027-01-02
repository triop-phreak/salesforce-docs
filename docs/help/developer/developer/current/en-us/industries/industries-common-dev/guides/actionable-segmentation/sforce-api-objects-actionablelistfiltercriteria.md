---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 589d3808728bbca50a1ef7233e5202c4f755e7a624788c23573f8aa9f37d625a
title: ActionableListFilterCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-segmentation/sforce-api-objects-actionablelistfiltercriteria.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-actionablelistfiltercriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aec2ef02fc0dc12a98daaf8e0be25ed0656ad784603e99692f23fbd2641ce214
products:
  - Industry Solutions
---

# ActionableListFilterCriteria

Represents a logical expression containing filter conditions to include or exclude data from the dataset that's associated with the actionable list. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionableListId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The actionable list associated with the filter criteria.

  This field is a relationship field.

- **Relationship Name**: ActionableList
- **Relationship Type**: Lookup
- **Refers To**: ActionableList

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The ISO code for any currency allowed by the organization. Available only for organizations with the multicurrency feature enabled.
- **Default value**: `USD`
- **Possible values**:

  - `INR`—Indian Rupee
  - `USD`—U.S. Dollar

### FilterLogic

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort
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
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: Auto-assigned number that identifies the actionable list filter criteria record.

### SourceType

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The source type of the actionable list.
- **Possible values**:

  - `CrmAnalytics`—Crm Analytics
  - `DataCloudPlatform`—Data Cloud Platform

## Associated Objects

This object has the following associated objects. If the API version isnâ€™t specified, theyâ€™re available in the same API versions as this object. Otherwise, theyâ€™re available in the specified API version and later.

- [ActionableListFilterCriteriaChangeEvent](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [ActionableListFilterCriteriaFeed](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [ActionableListFilterCriteriaHistory](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [ActionableListFilterCriteriaOwnerSharingRule](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [ActionableListFilterCriteriaShare](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
