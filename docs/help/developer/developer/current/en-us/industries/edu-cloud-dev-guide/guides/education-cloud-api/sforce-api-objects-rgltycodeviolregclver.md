---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ca71746f7c63fa81aea4cd4694638c33a6447b5b2c0a8fd2a2a2a264575d884
title: RgltyCodeViolRegClVer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-rgltycodeviolregclver.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-rgltycodeviolregclver.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c02e45fb20f839029cf18d11a8036d4b0852e78c2b0e8ef91e98f69c603eac0
products:
  - Education
---

# RgltyCodeViolRegClVer

Represents a junction between Regulatory Code Violation and Regulation Clause Version objects. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The ISO code for the currency associated with the Regulatory Code Regulation Clause Version.
-   **Default value**: `USD`
-   **Possible values**:

    -   `GBP`—British Pound
    -   `USD`—U.S. Dollar
### IsExcludedForRgltyClause

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether this violation is excluded for the given regulatory clause (true) or not (false). The default value is false.

    The default value is false.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**

### RegulationClauseVersionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Regulation Clause Version associated with the record.

    This field is a relationship field.

-   **Relationship Name**: RegulationClauseVersion
-   **Refers To**: RegulationClauseVersion

### RegulatoryCodeViolationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Regulatory Code Violation associated with the record.

    This field is a relationship field.

-   **Relationship Name**: RegulatoryCodeViolation
-   **Relationship Type**: Master-detail
-   **Refers To**: RegulatoryCodeViolation (the master object)

