---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9087ac8257bf7d34c0ecd6cdc5365fecf2e09ca2129e7fc940121596d9b2b333
title: CaseParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/case-management/standard-objects/sforce-api-objects-caseparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-caseparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d7a5a3cb47ea3aa33fc33d91144c3ef7ab47c1456c2d94c9cdda8f7be32de7b
products:
  - Public Sector
---



# CaseParticipant

Represents a junction between a case, and an account or a contact. This object stores the details of the participant associated with a case. This participant could be the applicant, co-applicant, a household, or even a business account. This object is available in API version 54.0 and later.



**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AuthorizationProof

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: How the participant communicated their consent. This field is available in API version 58.0 and later.
- **Possible values**:

  - `Email Consent`
  - `Joint Ownership`
  - `Power of Attorney`
  - `Verbal Consent`

### CaseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The case associated with the case participant record.

  This field is a relationship field.

- **Relationship Name**: Case
- **Relationship Type**: Master-Detail
- **Refers To**: Case

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user viewed this record.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the case participant record.

### ParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The participant associated with the case participant record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Participant
- **Relationship Type**: Lookup
- **Refers To**: Account, Contact

### PreferredCallTimeFrom

- **Type**: time
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The start of the preferred time window for contacting the participant. This field is available in API version 58.0 and later.

### PreferredCallTimeTo

- **Type**: time
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The end of the preferred time window for contacting the participant. This field is available in API version 58.0 and later.

### PreferredCommunicationMode

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: How the participant prefers to receive messages. This field is available in API version 58.0 and later.
- **Possible values**:

  - `Email`
  - `Phone`
  - `SMS`

### Role

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the role of the case participant.
- **Default value**: `Applicant`
- **Possible values**:

  - `Applicant`
  - `Inspection Officer`
  - `Lawyer`
  - `Observer`
  - `Perpetrator`
  - `Primary Caretaker`
  - `Victim`

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Specifies the status of the case participant.
- **Possible values**:

  - `Active`
  - `Inactive`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CaseParticipantChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [CaseParticipantFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [CaseParticipantHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [CaseParticipantOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [CaseParticipantShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
