---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f286bb7942788c8c96b611230dd930ba9de2ab17131720732ca2a53335f45e6f
title: StageTransitionEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-stagetransitionentry.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-stagetransitionentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efe4bd61b64785d320a9835f4d1f41838e14d8cf6c0f907bae1ba1d98214673f
products:
  - Financial Services
---

# StageTransitionEntry

Represents the information about the runtime instance of the object stage transition. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### FromStageValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the value of object state before the transition.

    This field is a relationship field.

-   **Relationship Name**: FromStageValue
-   **Refers To**: StageValue

### FulfillmentPlanId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Defines the plan for object stage transition.

    This field is a relationship field.

-   **Relationship Name**: FulfillmentPlan
-   **Refers To**: FulfillmentPlan

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the stage transition entry record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**:

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ReferenceRecord

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The record ID of the associated stage transition.

### StageTransitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The object state transition associated with the object state transition instance.

    This field is a relationship field.

-   **Relationship Name**: StageTransition
-   **Refers To**: StageTransition

### StageTransitionPlanStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The transition plan status.
-   **Possible values**:

    -   `Completed`
    -   `InProgress`—In Progress
    -   `New`

### ToStageValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the value of object state after the transition.

    This field is a relationship field.

-   **Relationship Name**: ToStageValue
-   **Refers To**: StageValue

