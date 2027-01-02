---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e688e57a964296a6f7877029930ef032e64bd57b406b3313813977b95b73a06c
title: BenefitSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-benefitsession.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-benefitsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25278ba170a655be5074f7e881f469e1190e82e21adffa050fef70639a5aee54
products:
  - Public Sector
---

# BenefitSession

Represents information about an instance of a planned benefit delivery This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available if Program and Benefit Management is enabled in your org.

## Fields

### BenefitScheduleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The identifier of the benefit schedule that's associated with the benefit session.

    This field is a relationship field.

-   **Relationship Name**: BenefitSchedule
-   **Relationship Type**: Lookup
-   **Refers To**: BenefitSchedule

### EndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The end date and time of the benefit session.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the benefit session.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of this object.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PractitionerFacilityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The practitioner facility associated with the benefit session record.

    Available in API version 59.0 and later.

    This field is a relationship field.

-   **Relationship Name**: PractitionerFacility
-   **Relationship Type**: Lookup
-   **Refers To**: HealthcarePractitionerFacility

### StartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The start date and time of the benefit session.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The status of the benefit session.
-   **Possible values**:

    -   `Cancelled`
    -   `Completed`
    -   `Postponed`
    -   `Scheduled`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [BenefitSessionFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [BenefitSessionHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





