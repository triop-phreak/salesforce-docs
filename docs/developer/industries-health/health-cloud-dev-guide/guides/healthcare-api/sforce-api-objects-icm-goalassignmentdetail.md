---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 372c379512dc25158b7ee031a943171e40ed3f251e9b3c7704754a8285259d3f
title: GoalAssignmentDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-icm-goalassignmentdetail.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-icm-goalassignmentdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89e47eddf0bd4025311987861bfd77ec45f8fd125b95d03210b272c66d0eb764
products:
  - Health
---

# GoalAssignmentDetail

Represents additional information associated with a GoalAssignment record. This information may be the outcome of a goal or something addressed by it. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DetailCodeId

-   **Type**: Polymorphic Lookup
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the addition information associated to a goal. This field is used to specify standardized goal outcomes as codes.

    This field is a polymorphic relationship field.

-   **Relationship Name**: DetailCode
-   **Refers To**:

    -   CodeSet
    -   CodeSetBundle

### DetailRecordId

-   **Type**: Polymorphic Lookup
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: References clinical records that associate additional information to a goal. This information can be an outcome or an item addressed by the goal.
-   **Relationship Name**: DetailRecord
-   **Refers To**:

    -   CareObservation (Outcome Reference, Addressed Item)
    -   ClinicalServiceRequest (Addressed Item)
    -   HealthCondition (Addressed Item)
    -   MedicationRequest (Addressed Item)
    -   MedicationStatement (Addressed Item)

### DetailType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of additional information associated to the goal.
-   **Possible values**:

    -   `AddressedItem`—Addressed Item
    -   `OutcomeCode`—Outcome Code
    -   `OutcomeReference`—Outcome Reference

### GoalAssignmentId

-   **Type**: Lookup
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: References the parent goal that is associated with the additional information,
-   **Relationship Name**: GoalAssignment
-   **Refers To**: GoalAssignment

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

### OwnerId

-   **Type**: Polymorphic Lookup
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the record.
-   **Relationship Name**: Owner
-   **Refers To**:

    -   Group
    -   User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [GoalAssignmentDetailFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [GoalAssignmentDetailHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [GoalAssignmentDetailShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

