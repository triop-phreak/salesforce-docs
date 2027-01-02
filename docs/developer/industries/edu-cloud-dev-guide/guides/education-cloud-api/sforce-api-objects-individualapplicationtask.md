---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3de7cbde51b3b09b04fbb75bf569059326c882562fca114ff6851e657ec7324f
title: IndividualApplicationTask
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-individualapplicationtask.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-individualapplicationtask.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08b8ccf796d99d00455da38d5d1b51550f1ed6f9f253a7bd7b8fe0809351fe92
products:
  - Education
---

# IndividualApplicationTask

Represents a task related to an application. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApplicationDecisionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Application Decision associated with the Individual Application Task.

    This field is a relationship field.

-   **Relationship Name**: ApplicationDecision
-   **Refers To**: ApplicationDecision

### ApplicationReviewId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Application Review associated with the Individual Application Task.

    This field is a relationship field.

-   **Relationship Name**: ApplicationReview
-   **Refers To**: ApplicationReview

### ApplicationStageDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Application Stage Definition associated with the Application Task.

    This field is a relationship field.

-   **Relationship Name**: ApplicationStageDefinition
-   **Relationship Type**: Lookup
-   **Refers To**: ApplicationStageDefinition

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the Individual Application Task.

### DueDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date by which the Individual Application Task must be completed.

### EndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the Individual Application Task ends.

### IndividualApplicationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Individual Application associated with the Individual Application Task.

    This field is a relationship field.

-   **Relationship Name**: IndividualApplication
-   **Relationship Type**: Lookup
-   **Refers To**: IndividualApplication

### IsRequired

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the Individual Application Task is required (true) or not (false).
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the Individual Application Task.

### PreliminaryApplicationRefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Preliminary Application Reference associated with the Individual Application Task.

    This field is a relationship field.

-   **Relationship Name**: PreliminaryApplicationRef
-   **Relationship Type**: Lookup
-   **Refers To**: PreliminaryApplicationRef

### SavedApplicationUrl

-   **Type**: url
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The URL of a saved application that's associated with the Individual Application Task.

### SequenceNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The sequence in which the Individual Application Task must be performed.

### StartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the Individual Application Task starts.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the Individual Application Task.
-   **Possible values**:

    -   `Cancelled`
    -   `Completed`
    -   `Correction Requested`
    -   `In Progress`
    -   `Not Started`
    -   `Omitted`

### Type

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of the Individual Application Task.
-   **Possible values**:

    -   `Recruitment and Admissions`

