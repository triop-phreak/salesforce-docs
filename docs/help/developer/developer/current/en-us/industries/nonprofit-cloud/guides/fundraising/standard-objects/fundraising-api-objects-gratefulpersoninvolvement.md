---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e67158a551ed417d501f017e793ed42b2bba397dd5e7a758176530fd2e329b59
title: GratefulPersonInvolvement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/standard-objects/fundraising-api-objects-gratefulpersoninvolvement.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-api-objects-gratefulpersoninvolvement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f36fcefd5c846459965f4feac6a5c20beb823743aabc9f6cfe33a9daaedb83b7
products:
  - Nonprofit
---

# GratefulPersonInvolvement

Represents a person’s contextual relationship of gratitude with an institution, capturing the originating program or experience, attribution context, consent status, and engagement or solicitation constraints. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Consent

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the consent status.
- **Possible values**:

  - `Not Specified`
  - `Opted In`
  - `Opted Out`

### ConsentEmbargoUntil

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date until which solicitation and data processing are restricted for this patient.

### DepartmentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the department associated with the patient relationship.

  This field is a relationship field.

- **Relationship Name**: Department
- **Refers To**: Account

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The end date of the patient relationship or program affiliation.

### GratefulPersonId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The contact record of the patient that's associated with the grateful patient profile.

  This field is a relationship field.

- **Relationship Name**: GratefulPerson
- **Refers To**: Contact

### GratefulnessReason

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**:

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the owner of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ResponsiblePersonId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The contact record of the clinician that's associated with the grateful patient profile.

  This field is a relationship field.

- **Relationship Name**: ResponsiblePerson
- **Refers To**: Contact

### ServiceLineId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The account record of the healthcare program or service line that's associated with the grateful patient profile.

  This field is a polymorphic relationship field.

- **Relationship Name**: ServiceLine
- **Refers To**: Account, Program

### SolicitationRestriction

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the reason for solicitation restrictions.
- **Possible values**:

  - `Do Not Call`
  - `Do Not Contact`
  - `Do Not Email`
  - `Do Not Mail`
  - `Do Not Visit`
  - `No Restrictions`

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The start date of the patient relationship or program affiliation.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [GratefulPersonInvolvementChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [GratefulPersonInvolvementFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [GratefulPersonInvolvementHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [GratefulPersonInvolvementShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
