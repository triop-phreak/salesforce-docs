---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31855ffc4489fee910df8da4f71f5bd181bd3d32d8bb1cfe51e7fe36b4258174
title: ComplaintParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-complaintparticipant.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-complaintparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 123d2cf8029ebe1d7a842b3ad6f5e53a20ebbf57f4aff11d20f9cb5115ad11f2
products:
  - Salesforce Platform
---

# ComplaintParticipant

Represents a participant in an HR complaint case, linking individuals or groups to complaint records with their role and status.

## Version

Introduced in API version 54.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The auto-generated unique identifier for the complaint participant record.

### ParticipantId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the individual or group participating in the complaint. References an Account, Contact, Group, or User record.

This field is a polymorphic relationship field.
- **Relationship name:** Participant
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### PublicComplaintId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the PublicComplaint record to which this participant is linked. This is a master-detail relationship.

This field is a relationship field.
- **Relationship name:** PublicComplaint
- **Relationship type:** masterdetail
- **Refers to:** [PublicComplaint](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-publiccomplaint.html)

### Role

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The role of the participant in the complaint, such as complainant, respondent, or witness.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The current status of the participant's involvement in the complaint case.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ComplaintParticipantChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [ComplaintParticipantFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ComplaintParticipantHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ComplaintParticipantOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ComplaintParticipantShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

