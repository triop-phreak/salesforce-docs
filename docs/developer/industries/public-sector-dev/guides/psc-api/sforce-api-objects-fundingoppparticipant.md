---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00cef1ae10b3e76c720291c922a765bc67394e12a0754c5d1c27553bcff5ae7f
title: FundingOppParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-fundingoppparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-fundingoppparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba755601ec35bd7e6cf2dd5c8939342a74199d1f36d0e306c65732815350e4c4
products:
  - Public Sector
---



# FundingOppParticipant

Represents information about a user or group of participants who have access to a funding opportunity. This object is available in API version 60.0 and later.


**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.


## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules

This object is accessible only when the Grantmaking license is on, Grantmaking is active, Compliant Data Sharing is on, and users have the Managed Funding Awards system permission.

## Fields

### Comments

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The comments about why the participant has access to the funding opportunity.

### FundingOpportunityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The funding opportunity associated with the funding opportunity participant.

    This field is a relationship field.

-   **Relationship Name**: FundingOpportunity
-   **Relationship Type**: Master-Detail
-   **Refers To**: FundingOpportunity

### IsParticipantActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the funding opportunity participant is currently active (`true`) or not (`false`).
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
-   **Description**: The name of the funding opportunity participant.

### ParticipantId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The participant associated with the funding opportunity.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Participant
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ParticipantRoleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The participant role associated with the funding opportunity participant.

    This field is a relationship field.

-   **Relationship Name**: ParticipantRole
-   **Relationship Type**: Lookup
-   **Refers To**: ParticipantRole

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [FundingOppParticipantFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [FundingOppParticipantHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

