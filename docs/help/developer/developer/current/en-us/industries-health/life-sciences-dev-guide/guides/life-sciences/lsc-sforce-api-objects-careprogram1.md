---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 062bb482c02ca6d36fad4cb15ecdd7efe8538c39c9f6478a00f43a78218c95e2
title: CareProgram
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-careprogram1.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-careprogram1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da1dbc18e26644b87a5d799cfd322c8995725e7ba6949c4cdcdc8117a20eeb5d
products:
  - Life Sciences
---

# CareProgram

Standard and custom fields extend the standard CareProgram object to represent a compliance program to support the post-market regulatory process.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AnnounceDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the provider engagement compliance program becomes available to users.

### BudgetAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The budget approved for the care program.

### CancelDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the provider engagement compliance program cancels.

### Category

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the category of the program.
-   **Possible values**:

    -   `AdvancedTherapy`—Advanced Therapy
    -   `PatientServices`—Patient Services
    -   `ProviderEngagementCompliance`—Provider Engagement Compliance
    -   `TrialManagement`—Trial Management

### CurrentEnrolleeCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of enrollees who have joined the care program to date.

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: A short description explaining the program.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the provider engagement compliance program ends.

### ExtensionEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the extended provider engagement compliance cycle ends.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last referenced a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### ModificationEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date until which users can edit activities related to the provider engagement compliance program.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the provider engagement compliance program.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ParentProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the program that this program is part of, if any.

### PreCycleStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the provider engagement compliance pre cycle starts.

### PreferredContactPointType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the preferred contact point type used to complete the provider engagement compliance cycle.

### SourceSystem

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the system this record came from.

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The ID of the record in the external system. This field is unique within your organization

### SponsorId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the provider engagement compliance program starts.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Status of the program.
-   **Default value**: `New`
-   **Possible values**:

    -   `Cancelled`
    -   `Completed`
    -   `In Progress`
    -   `New`

### TargetEnrolleeCount

-   **Type**: int
-   **Properties**: Create, Defaulted on Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The target enrollee count of the care program.

