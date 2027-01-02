---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28cca0f819682e3b28dfd226398fc8df0ec5f37546da96fbdb5074f9cdbd3e05
title: Visit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-visits.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-visits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22e90cd6f13e197e954dab8e2142e189f1f64bbbd2a616a8f6d17c746bb4d0af
products:
  - Public Sector
---

# Visit

Represents a visit to inspect, assess compliance, or assess an applicant’s ability to get a license or permit or inspect. This object is available in API version 47.0 and later.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### AccountID

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account that is associated with a visit. This field is available in API versions 48.0 and later.

### ActualVisitEndTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort
-   **Description**: The date and time when the visit ended.

### ActualVisitStartTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort
-   **Description**: The date and time when the visit started.

### ContextId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The purpose of a visit, such as business license application, or complaint. This field is available in API versions 48.0 and later.

### InspectionOverview

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The Einstein-generated historical overview of current and previous inspection visits.

    Available in API versions 62.0 and later. Einstein Generative AI for Public Sector must be enabled.


### InstructionDescription

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Special instructions provided by a compliance manager or an administrator.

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
-   **Description**: Unique identifier for the visit record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the visit record owner.

### ParentVisitId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The parent visit associated with the current visit.

    This field is a relationship field.

    Available in API version 61.0 and later.

-   **Relationship Name**: ParentVisit
-   **Relationship Type**: Lookup
-   **Refers To**: Visit

### PlaceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: ID of the place that inspector visits.

### PlannedVisitEndTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the visit is expected to end.

### PlannedVisitStartTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The date and time when the visit is expected to start.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The status of the visit.
-   **Possible values**:

    -   `Abandoned`
    -   `Completed`
    -   `InProgress`
    -   `Planned`

### StatusRemarks

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The reasons for abandoning or completing the visit as provided by the inspector.

### VisitPriority

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The priority of the visit.
-   **Possible values**:

    -   `High`
    -   `Low`
    -   `Medium`

### VisitorId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the inspector visiting the store.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.



- [VisitFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [VisitHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [VisitShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

