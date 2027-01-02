---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2ff84d473caaa6c73bc5e1d1e075d49df4ed5bfd2ad4278b95758d4c27ba5bf
title: ComplaintParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/case-management/standard-objects/sforce-api-objects-complaintparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-complaintparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3d8ca511330146d8028aa9986c4dd0e470b87996e523b57dd96578e91164158
products:
  - Public Sector
---



# ComplaintParticipant

Represents a junction between a public complaint, and an account or a contact. This object stores the details of the participant who registers a complaint with the authorities. This participant could be the applicant, co-applicant, a household, or even a business account. This object is available in API version 54.0 and later.



**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

When Compliant Data Sharing is enabled for the Public Complaint object, a complaint participant represents information about a user or group of participants who have access to a public complaint.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Comments

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The comments about why the participant has access to the public complaint.

  Available in API version 62.0 and later, when Compliant Data Sharing is enabled for the Public Complaint object.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Specifies whether the participant's association with the public complaint is active (true) or not (false).

  Available in API version 62.0 and later, when Compliant Data Sharing is enabled for the Public Complaint object.

- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (`LastReferencedDate`) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the complaint participant record.

### ParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The participant associated with the complaint participant record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Participant
- **Refers To**: Account, Contact, Group, User

### ParticipantRoleId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The participant role associated with the complaint participant record.

  This field is a relationship field.

  Available in API version 62.0 and later, when Compliant Data Sharing is enabled for the Public Complaint object.

- **Relationship Name**: ParticipantRole
- **Refers To**: ParticipantRole

### PublicComplaintId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The public complaint associated with the complaint participant record.

  This field is a relationship field.

- **Relationship Name**: PublicComplaint
- **Relationship Type**: Master-Detail
- **Refers To**: PublicComplaint

### Role

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the role of the complaint participant.

  The new Nillable property is available in API version 58.0 and later.

- **Possible values**:

  - `Observer`
  - `Perpetrator`
  - `Reporter`
  - `Victim`

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the status of the complaint participant.
- **Default value**: `Active`
- **Possible values**:

  - `Active`
  - `Inactive`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.


- [ComplaintParticipantFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ComplaintParticipantHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.


