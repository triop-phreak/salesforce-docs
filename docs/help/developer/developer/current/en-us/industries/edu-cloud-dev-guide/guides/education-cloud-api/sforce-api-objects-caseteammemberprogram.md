---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3342201f7d7cf8ef1cb62032d440d79d4dab57bba327964027bc65a0cc25c8b0
title: CaseTeamMemberProgram
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-caseteammemberprogram.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-caseteammemberprogram.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b6f9040defa0c7e7cfd4425cf6be9cd5e2d94a82ff52402a38fcdf6b0ab6322
products:
  - Education
---

# CaseTeamMemberProgram

Represents mapping information between Case Team Member and Program. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CaseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The case that's associated with the case team member.

    This field is a relationship field.

-   **Relationship Name**: Case
-   **Relationship Type**: Lookup
-   **Refers To**: Case

### CaseTeamMember

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The case team member that is mapped to one or more programs.

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The ISO code for the currency.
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
-   **Description**: The name of the case team member program record.

### ProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The program that is mapped to case team members.

    This field is a relationship field.

-   **Relationship Name**: Program
-   **Relationship Type**: Lookup
-   **Refers To**: Program

