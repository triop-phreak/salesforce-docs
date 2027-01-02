---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f925a5a58d141b8dae823bbc096f2b9b5d77c783ea0b5cd67612a6d62ced7e89
title: AssessmentEnvelope
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-assessmentenvelope.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-assessmentenvelope.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e0cf6f4da3be600e89f6c0c2ff69f3fa28b9be4b276318778ee3012f59fa8cb
products:
  - Life Sciences
---

# AssessmentEnvelope

Represents information about an envelope that contains the assessments related to a user. For example, you can create an envelope that contains assessments for a patient or a caregiver related to depression or anxiety. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The recipient of the assessment envelope, such as a patient.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The recipient of the assessment envelope, such as a caregiver.

    This field is a relationship field.

-   **Relationship Name**: Contact
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### ExpirationDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The date and time of assessment envelope expiration.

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
-   **Description**: The name of the assessment envelope.

### NotificationStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The sent status of the assessment envelope
-   **Possible values**:

    -   `NotSent`
    -   `Sent`

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### RequestReferenceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reference to the context of the assessment envelope request.

    This field is a polymorphic relationship field.

-   **Relationship Name**: RequestReference
-   **Relationship Type**: Lookup
-   **Refers To**: Case, ClinicalEncounter, ClinicalServiceRequest, ServiceAppointment

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the envelope that contains the assessments
-   **Possible values**:

    -   `Completed`
    -   `InProgress`—In Progress
    -   `NotStarted`—Not Started

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AssessmentEnvelopeChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 60.0)

    - : Change events are available for the object.

- [AssessmentEnvelopeFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [AssessmentEnvelopeHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [AssessmentEnvelopeOwnerSharingRule](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [AssessmentEnvelopeShare](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

