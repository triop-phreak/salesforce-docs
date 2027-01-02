---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3f2e026bf3a6ba2880f5d805f2d7c4eee11d97e8641ac19e0c5bdc255414703
title: RestrictedParty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/event-management/standard-objects/sforce-api-objects-restrictedparty.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-restrictedparty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4a214bcbd5ab0ee56e29131fbba98cac48088935ef02d78aa1b9a61a3031bb3
products:
  - Life Sciences
---

# RestrictedParty

Represents a party such as a participant, a speaker, or a vendor that's restricted from taking part in a managed event. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The ID of the account who is restricted from performing a specific role at managed events.

  This field is a relationship field.

- **Relationship Name**: Account
- **Refers To**: Account

### ContactId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The ID of the contact who is restricted from performing a specific role at managed events.

  This field is a relationship field.

- **Relationship Name**: Contact
- **Refers To**: Contact

### CountryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the country in which the party is restricted.

  This field is a relationship field.

- **Relationship Name**: Country
- **Refers To**: GeoCountry

### EndDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Specifies the date and time until when the restriction is effective for the party.

### ExpertId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The expert who is restricted from performing a specific role at managed events.

  This field is a relationship field.

- **Relationship Name**: Expert
- **Refers To**: Expert

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastVerificationDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The last date and time when the party's restricion status was verified.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record.

### LeadId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The ID of the lead who is restricted from performing a specific role at managed events.

  This field is a relationship field.

- **Relationship Name**: Lead
- **Refers To**: Lead

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the restricted party

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ParticipantRoleId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The participant role that the party is restricted from performing at managed events

  This field is a relationship field.

- **Relationship Name**: ParticipantRole
- **Refers To**: ParticipantRole

### PartyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the party who is restricted from performing a specific role at managed events.

  This field is a polymorphic relationship field.

- **Relationship Name**: Party
- **Refers To**: Account, Contact, Expert, Lead, User

### PartyType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the type of party that's restricted from taking part in managed events.

### Reason

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The reason due to which the party is restricted.

### ReasonCategory

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the type of restriction placed on the participant.

### RestrictionResolutionReason

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The reason due to which the party has been removed from restriction.

### RestrictionResolutionStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the status of the process that checks whether the party can be moved from restriction

### RoleId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The role that the party is restricted from performing at managed events. If a value isn't specified, it indicates that all roles are restircted.

  This field is a relationship field.

- **Relationship Name**: Role
- **Refers To**: ParticipantRole

### SourceSystem

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the external system that generated the record.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The ID of the record in the external system.

### StartDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Specifies the date and time from when the restriction is effective for the participant.

### StateId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the State in which the party is restricted.

  This field is a relationship field.

- **Relationship Name**: State
- **Refers To**: GeoState

### UsageType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the type of application that the record is for.
- **Possible values**:

  - `ManagedEvent`—

### UserId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The ID of the user who is restricted from performing a specific role at managed events.

  This field is a relationship field.

- **Relationship Name**: User
- **Refers To**: User

### VerificationType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the type of verification that's performed to determine whether the party must remain in restriction.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [RestrictedPartyFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [RestrictedPartyHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [RestrictedPartyShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
