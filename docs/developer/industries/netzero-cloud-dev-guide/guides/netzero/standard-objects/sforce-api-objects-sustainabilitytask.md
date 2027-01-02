---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f89299aee0fd939ae94c9a59f8254c49698e7ae754b6518d5b1584fa75ee2b01
title: SustainabilityTask
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-sustainabilitytask.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-sustainabilitytask.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a0c28a42da022113ee37040b551d46caed7bcb3f76dac8d804911bb4829aaff
products:
  - Net Zero
---

# SustainabilityTask

Represents the tasks that the sustainability stakeholder does for a sustainability task group. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### SustainabilityTaskGroupId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The sustainability task group that's related to the sustainability task. This field is a relationship field.
-   **Relationship Name**: SustainabilityTaskGroup
-   **Refers To**: SustainabilityTaskGroup

### TaskId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The task that's related to the sustainability task. This field is a relationship field.
-   **Relationship Name**: Task
-   **Refers To**: Task

### TaskStatus

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Nillable, Sort
-   **Description**: The status of the task related to the sustainability task.
-   **Default value**: `Not Started`
-   **Possible values**:

    -   `Completed`
    -   `Deferred`
    -   `In Progress`
    -   `Not Started`
    -   `Waiting on someone else`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [SustainabilityTaskHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [SustainabilityTaskShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

