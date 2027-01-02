---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d4132d89d48e5c63e549fac01b423d8b3aba24db23d86b6e4648d45dc924fb1
title: GoalAssignmentDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-psc-api-objects-goalassignmentdetail.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-psc-api-objects-goalassignmentdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62bcf9a0a6b7fd51d1d1c378c9f9ae08c63f94f1396b03c754b6d518238dff89
products:
  - Public Sector
---

# GoalAssignmentDetail

Represents additional information associated with a goal assignment. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available if care plans are enabled in your org. To access the object, you need the Care Plans Access permission set or the Care Plans permission set license.

## Fields

### DetailCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the addition information associated to a goal. This field is used to specify standardized goal outcomes as codes.

    This field is a polymorphic relationship field.

-   **Relationship Name**: DetailCode
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSet, CodeSetBundle

### DetailRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reference record that represents additional information associated with the goal assignment.

    This field is a polymorphic relationship field.

-   **Relationship Name**: DetailRecord
-   **Relationship Type**: Lookup
-   **Refers To**: CareBarrier

### GoalAssignmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the associated goal assignment.

    This field is a relationship field.

-   **Relationship Name**: GoalAssignment
-   **Relationship Type**: Master-detail
-   **Refers To**: GoalAssignment (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (`LastReferencedDate`) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the goal assignment detail.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the record owner.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [GoalAssignmentDetailFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [GoalAssignmentDetailHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [GoalAssignmentDetailShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

