---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd13f38910e8e1da119d3b5b2022d85dc261a5eca4e651ee60137718cb20ebbe
title: ActionableListFilterCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-actionablelistfiltercriteria.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-actionablelistfiltercriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea1345016fcdca4a6b781fc87ef3a04268ecd8168d15d2c8e05bc0a19738bab3
products:
  - Life Sciences
---

# ActionableListFilterCriteria

Represents a logical expression containing filter conditions to include or exclude data from the dataset that's associated with the actionable list. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionableListId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The actionable list associated with the filter criteria.

  This field is a relationship field.

- **Relationship Name**: ActionableList
- **Relationship Type**: Master-detail
- **Refers To**: ActionableList (the master object)

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The ISO code for any currency allowed by the organization. Available only for organizations with the multicurrency feature enabled.
- **Default value**: `USD`
- **Possible values**:

  - `USD`—U.S. Dollar

### FilterLogic

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The logical expression of the filter criteria in the text format.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The auto-assigned number that identifies the actionable list filter criteria record.

### SourceType

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Specifies the source type of the actionable list.
- **Possible values**:

  - `CrmAnalytics`—Crm Analytics
  - `DataCloudPlatform`—Data Cloud Platform

