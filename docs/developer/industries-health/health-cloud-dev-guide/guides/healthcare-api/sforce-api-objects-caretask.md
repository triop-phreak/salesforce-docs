---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f49906b4e8aed3f5bd0048dee9cdb4d29e9b42e298972370305506605fe8b631
title: CareTask
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-caretask.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-caretask.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b091b46f58d576074f6ed10fe998f6fd3821cad4246e9d851065b3da0a8b793a
products:
  - Health
---

# CareTask

Represents additional information about a healthcare-related task such as process status, beneficiary, and related tasks. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A name or code that describes the task.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ActionCode
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSet, CodeSetBundle

### ActualEndDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date when the task ends.

### ActualStartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date when the task starts.

### BeneficiaryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The party who benefits from the task.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Beneficiary
-   **Relationship Type**: Lookup
-   **Refers To**: Account, HealthcareProvider

### ClinicalEncounterId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The associated clinical encounter for which the task was created.

    This field is a relationship field.

-   **Relationship Name**: ClinicalEncounter
-   **Relationship Type**: Lookup
-   **Refers To**: ClinicalEncounter

### ContentResource

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the endpoints or URLs to relevant educational resources such as PDFs.

### ExpectedEndDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date when the task is expected to end.

### ExpectedStartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date when the task is expected to start.

### ExtlTaskDefIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID or URL of the external task definition in the source system.

### GroupIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The shared ID of multiple independent tasks.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed the record.

### LocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The location where the task is performed.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Location
-   **Relationship Type**: Lookup
-   **Refers To**: HealthcareFacility, Location

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the care task record.

### OwnedById

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The party who's responsible for executing the task.

    This field is a polymorphic relationship field.

-   **Relationship Name**: OwnedBy
-   **Relationship Type**: Lookup
-   **Refers To**: Account, CareRegisteredDevice, Contact, User

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the care task record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ParentCareTaskId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The associated care task.

    This field is a relationship field.

-   **Relationship Name**: ParentCareTask
-   **Relationship Type**: Lookup
-   **Refers To**: CareTask

### ProcessStatusId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The business-specific process status of the task.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ProcessStatus
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSet, CodeSetBundle

### RequestedById

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The party who created the task.

    This field is a polymorphic relationship field.

-   **Relationship Name**: RequestedBy
-   **Relationship Type**: Lookup
-   **Refers To**: Account, CareRegisteredDevice, Contact, HealthcareProvider, User

### SequenceNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The sequence number in which the task is performed.

### ShouldIgnore

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates if the action specified in the task should be ignored or performed.
-   **Default value**: `false`

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the record in the external source system.

### SourceSystemModifiedDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the record was last modified in the external source system.

### SourceSystemName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the external source system from which the record was imported.

### StatusReason

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reason for the status of the task.

### TaskId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The task associated with the care task.

    This field is a relationship field.

-   **Relationship Name**: Task
-   **Relationship Type**: Lookup
-   **Refers To**: Task

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CareTaskChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [CareTaskFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [CareTaskHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [CareTaskShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

