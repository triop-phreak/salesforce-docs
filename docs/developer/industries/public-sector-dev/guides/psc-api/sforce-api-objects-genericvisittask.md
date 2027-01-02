---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1cd29c9e0c07d39cf1a661df008624e7e4bf153efcc76e6e6818e15bf3c4da9
title: GenericVisitTask
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-genericvisittask.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-genericvisittask.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69b8f337a4bd04acbf1791a80b777babae76e584575bc9f88cef3f3dbf7a6b40
products:
  - Public Sector
---

# GenericVisitTask

Represents information about a task that can be performed during a visit.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DefinitionReferenceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The definition record associated with the runtime record. The value is null when the definition record is created.

    This field is a relationship field.

-   **Relationship Name**: DefinitionReference
-   **Relationship Type**: Lookup
-   **Refers To**: GenericVisitTask

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the task.

### EndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The end date and time of the visit task.

### IsDefinition

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the record is a definition record.
-   **Default value**: `false`

### IsRequired

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether a task must be completed to complete a visit.
-   **Default value**: `false`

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
-   **Description**: Name of the generic visit task.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the generic visit task record owner.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### Sequence

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The sequence in which the visit task can be performed.

### StartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The start date and time of the visit task.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies the status of the generic visit task.
-   **Default value**: `Is Defined`
-   **Possible values**:

    -   `Completed`
    -   `In Progress`
    -   `Is Defined`
    -   `Not Started`

### StatusCode

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Restricted picklist, Sort
-   **Description**: Specifies the status code of the generic visit task.
-   **Default value**: `IsDefined`
-   **Possible values**:

    -   `Completed`
    -   `InProgress`— In Progress
    -   `IsDefined`— Is Defined
    -   `NotStarted`— Not Started

### VisitId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The visit associated with the record.

    This field is a relationship field.

-   **Relationship Name**: Visit
-   **Relationship Type**: Lookup
-   **Refers To**: Visit

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [GenericVisitTaskChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [GenericVisitTaskFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [GenericVisitTaskHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [GenericVisitTaskOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [GenericVisitTaskShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

