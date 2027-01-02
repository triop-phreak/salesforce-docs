---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c5d42c6bc317d458533ad7fc09be0b3c7954aca4a024f69e0005a838ebb458f
title: FundingOppParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/grantmaking-dev/guides/object-ref/npc-grantmaking-fundingoppparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/npc-grantmaking-fundingoppparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69cd1414cce6069a7296bce16301a368b0dd3d911d325484277cc305b3d55a66
products:
  - Nonprofit
---

# FundingOppParticipant

Represents information about a user or group of participants who have access to a funding opportunity. This object is available in API version 60.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and the Manage Funding Awards system permission is assigned to users.

## Fields

### Comments

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The comments about why the participant has access to the funding opportunity.

### FundingOpportunityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The funding opportunity associated with the funding opportunity participant.

  This field is a relationship field.

- **Relationship Name**: FundingOpportunity
- **Relationship Type**: Master-Detail
- **Refers To**: FundingOpportunity

### IsParticipantActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the funding opportunity participant is currently active (`true`) or not (`false`).
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the funding opportunity participant.

### ParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The participant associated with the funding opportunity.

  This field is a polymorphic relationship field.

- **Relationship Name**: Participant
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### ParticipantRoleId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The participant role associated with the funding opportunity participant.

  This field is a relationship field.

- **Relationship Name**: ParticipantRole
- **Relationship Type**: Lookup
- **Refers To**: ParticipantRole

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [FundingOppParticipantFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [FundingOppParticipantHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
