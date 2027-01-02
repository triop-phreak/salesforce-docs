---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17366f42487d9c781b6966cdc3f0b976dc5dd16417c57775180b8d036bc0348e
title: ApptReasonEngmtChannelType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-sforce-api-objects-apptreasonengmtchanneltype.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-sforce-api-objects-apptreasonengmtchanneltype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 758e6f49b6b93edccce10374f0e184c807bcfe42d4e487ed100127b10b0685ba
products:
  - Health
---

# ApptReasonEngmtChannelType

Represents an available engagement channel for a given AppointmentReason. Possible engagement channels could be video, phone, or in person. Possible appointment reasons could be annual physical, fever, or physical therapy. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AppointmentReasonId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The patient's reason for making this appointment.

    This field is a relationship field.

-   **Relationship Name**: AppointmentReason
-   **Relationship Type**: Lookup
-   **Refers To**: AppointmentReason

### DefaultWorkTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The work type that defines the default parameters that apply to a new patient. This field is a relationship field.
-   **Relationship Name**: DefaultWorkType
-   **Relationship Type**: Lookup
-   **Refers To**: WorkType

### EngagementChannelTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The channel that the patient can access related to the appointment reason.

    This field is a relationship field.

-   **Relationship Name**: EngagementChannelType
-   **Relationship Type**: Lookup
-   **Refers To**: EngagementChannelType

### EstablishedWorkTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The work type that defines the parameters that apply to an established patient, if different from the default work type.

    This field is a relationship field.

-   **Relationship Name**: EstablishedWorkType
-   **Relationship Type**: Lookup
-   **Refers To**: WorkType

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when this record was last modified. Its label in the user interface is `Last Modified Date`.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when a user most recently viewed this record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the `ApptReasonEngmtChannelType` record.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ApptReasonEngmtChannelTypeFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [ApptReasonEngmtChannelTypeHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

