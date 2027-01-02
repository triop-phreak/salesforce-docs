---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b344a9f279a4e0d044246ef2eda6132f65ffcf5b9f5cdb8450e09d405677c7c
title: RgltyCodeRegClauseVer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-rgltycoderegclausever.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-rgltycoderegclausever.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d040dc59ee99aae9f6e1c749896e1a0c96b9e44ad74a33811c7c93fcc562fce0
products:
  - Education
---

# RgltyCodeRegClauseVer

Represents a junction between Regulatory Code and Regulation Clause Version objects. This object is available in API version 63.0 and later.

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
-   **Description**: The name of the Regulatory Code Regulation Clause Version.

### RegulationClauseVersionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Regulation Clause Version associated with the record.

    This field is a relationship field.

-   **Relationship Name**: RegulationClauseVersion
-   **Refers To**: RegulationClauseVersion

### RegulatoryCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Regulatory Code associated with the record.

    This field is a relationship field.

-   **Relationship Name**: RegulatoryCode
-   **Relationship Type**: Master-detail
-   **Refers To**: RegulatoryCode (the master object)

