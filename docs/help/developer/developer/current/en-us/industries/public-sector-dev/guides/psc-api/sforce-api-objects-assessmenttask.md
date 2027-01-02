---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7615a98fa57b58e6e15ee5cbdd8a3ab289be87f24af9770ea5aaed44e9ff853b
title: AssessmentTask
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-assessmenttask.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-assessmenttask.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92ee57cf96831af5126aa3982e52410569347798792869dc132faf9752aeb6f0
products:
  - Public Sector
---

# AssessmentTask

Perform tasks in inspections to capture information. This object is available in API version 47.0 and later.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### AssessmentTaskDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The assessment task definition that is referenced for the task. This field is available in API version 48.0 and later.

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Description of task that has to be performed at the store.

### End Time

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Time when the task was completed by the inspector.

### IsRequired

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicate whether a task must be completed to complete a visit. This field is available in API version 48.0 and later.
-   **Default value**: `False`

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
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Unique identification of the task.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the assessment task record owner.

### ParentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The visit associated with an assessment task. This field is available in API version 48.0 and later.

### SequenceNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The sequence in which the tasks must be performed. This field is available in API version 48.0 and later.

### Start Time

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Time when the task was started by a inspector.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: View the status of a task. This field is available in API version 48.0 and later.
-   **Possible values**:

    -   `Completed`
    -   `InProgress`—In Progress
    -   `NotStarted`—Not Started

### TaskType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort
-   **Description**: Type of a task that an inspector can perform during the visit.

