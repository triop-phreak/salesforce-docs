---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25d5fd77d73783f94e370b143c91334878ad351f1a592fb3d56bcc2dcba475e9
title: OmniProcessOmniAsmtTask
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-omniprocessomniasmttask.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-omniprocessomniasmttask.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a5b94038e12de25935bdd54ad130b4b2808c0f70865cfb6072a82e33d1c6c5f
products:
  - Public Sector
---

# OmniProcessOmniAsmtTask

Represents a junction between an omni process and an omni assessment task. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the omni process omni assessment task record.

### OmniAssessmentTaskId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The omni assessment task record associated with the omni process.

    This field is a relationship field.

-   **Relationship Name**: OmniAssessmentTask
-   **Refers To**: OmniAssessmentTask

### OmniProcessId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The omni process record associated with the omni assessment task when it is executed.

    This field is a relationship field.

-   **Relationship Name**: OmniProcess
-   **Refers To**: OmniProcess

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the omni process omni assessment task record owner.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User
