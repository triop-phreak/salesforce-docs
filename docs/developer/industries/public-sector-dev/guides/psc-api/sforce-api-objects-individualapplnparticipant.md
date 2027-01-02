---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 222a4428bd610a1ac04a491c6e019c2c89021dfbe965dc1a046717bfa8c477b1
title: IndividualApplnParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-individualapplnparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-individualapplnparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f9613ea9734c744ac4316b3fcc57a4cc9fdf556487c7ea4a8c538597d0c4777
products:
  - Public Sector
---



# IndividualApplnParticipant

Represents information about a user or group of participants who have access to a individual application. This object is available in API version 59.0 and later.


**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.


## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules

This object is accessible only when the Grantmaking license is on, Grantmaking is active, Compliant Data Sharing is on, and users have the Managed Funding Awards system permission.

## Fields

### Comments

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The comments about why the participant has access to the individual application.

### IndividualApplicationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The individual application associated with the individual application participant.

    This field is a relationship field.

-   **Relationship Name**: IndividualApplication
-   **Relationship Type**: Master-Detail
-   **Refers To**: IndividualApplication

### IsParticipantActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the individual application participant is currently active (`true`) or not (`false`).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the individual application participant.

### ParticipantId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The participant associated with the individual application.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Participant
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ParticipantRoleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The participant role associated with the individual application participant.

    This field is a relationship field.

-   **Relationship Name**: ParticipantRole
-   **Relationship Type**: Lookup
-   **Refers To**: ParticipantRole

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [IndividualApplnParticipantFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [IndividualApplnParticipantHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

