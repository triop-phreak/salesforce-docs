---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1801a28886d991215b89b1b82bf3e119867322a1060512c33b799b45f4dc5d2
title: ExternalLearning
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-externallearning.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-externallearning.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57d50d2b177fbdc783bde0e79ef9408ad4e6c19311eb2139cc0b7761302e5092
products:
  - Education
---

# ExternalLearning

Represents information that defines a training that is made available by an external provider as a course, program, or on-site experience, for a contact. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the External Learning.

### Duration

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The duration of the External Learning.

### DurationIncrement

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The value by which the duration of the external learning can increase, up to the maximum duration. Read-only field that's derived from the related learning record.

### DurationMaximum

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The maximum duration that a learner can request or earn for the external learning when the duration is variable. Read-only field that's derived from the related learning record.

### DurationUnit

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Specifies the duration unit of the External Learning.
-   **Possible values**:

    -   `Clock Hours`
    -   `Continuing Education Units`
    -   `Credit Hours`
    -   `No Credit`
    -   `Other`

### FieldOfStudy

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the field of study for the External Learning.
-   **Possible values**:

    -   `Career and Technical Education`
    -   `Composite`
    -   `Critical Reading`
    -   `English`
    -   `English Language Arts`
    -   `Fine and Performing Arts`
    -   `Foreign Language and Literature`
    -   `Life and Physical Sciences`
    -   `Mathematics`
    -   `Military Science`
    -   `Other`
    -   `Physical, Health, and Safety Education`
    -   `Reading`
    -   `Religious Education and Theology`
    -   `Science`
    -   `Social Sciences and History`
    -   `Social Studies`
    -   `Writing`

### Identifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The identifier of the External Learning.

### IsActive

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the External Learning is active (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### LearningId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent Learning related to the External Learning.

    This field is a relationship field.

-   **Relationship Name**: Learning
-   **Relationship Type**: Master-detail
-   **Refers To**: Learning (the master object)

### LearningNumber

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The numeric value of the learning.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the External Learning.

### ProviderId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The educational institution related to the External Learning.

    This field is a relationship field.

-   **Relationship Name**: Provider
-   **Refers To**: Account

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the transfer status of the External Learning.
-   **Possible values**:

    -   `InReview`—In Review
    -   `NonTransferable`—Non Transferable
    -   `Pending`
    -   `Transferable`

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of the External Learning.
-   **Possible values**:

    -   `Education`
    -   `Employment`
    -   `Examination`
    -   `Military`
    -   `Other`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ExternalLearningHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

