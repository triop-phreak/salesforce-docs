---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22c679ff12a725bf5a5062406084de41fd2d70d5f6d604636e1413c49dd24d11
title: IntakeFormSectionPtcp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-intakeformsectionptcp.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-intakeformsectionptcp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9c5919374b8e589d77353f68c677857022eca791c3e9c8b5909220854b46c0d
products:
  - Public Sector
---

# IntakeFormSectionPtcp

Represents information about a user or group of participants who have access to an intake form section. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Comments

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The comments about why the participant has access to the intake form section.

### IntakeFormSectionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The intake form section associated with the intake form section participant record.

    This field is a relationship field.

-   **Relationship Name**: IntakeFormSection
-   **Relationship Type**: Master-detail
-   **Refers To**: IntakeFormSection (the master object)

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether the participant's association with the intake form section is active (`true`) or not (`false`).
-   **Default value**: `false`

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
-   **Description**: The name of the intake form section participant.

### ParticipantId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The participant associated with the intake form section participant record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Participant
-   **Refers To**: Group, User

### ParticipantRoleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The participant role associated with the intake form section participant record.

    This field is a relationship field.

-   **Relationship Name**: ParticipantRole
-   **Refers To**: ParticipantRole

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [IntakeFormSectionPtcpFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [IntakeFormSectionPtcpHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





