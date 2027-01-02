---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83400c2a7b1b9d92ae1594aad38dc3565557007448138b1149d0440a41685642
title: BenefitSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/standard-objects/sforce-api-objects-benefitsession.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-benefitsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57bed078922778e41802b9a3a9d2238146d537ce8379dab887b5de95f68b47c1
products:
  - Nonprofit
---

# BenefitSession

Represents information about an instance of a planned benefit delivery This object is available in API version 57.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AbsenteesCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The total number of participants who didn't attend the benefit session.

  This field is available from API version 65.0 and later.

### AttendanceRate

- **Type**: percent
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The percentage of participants who attended the benefit session. The value of this field is calculated by a formula: (Attendees Count) / (Attendees Count + Absentees Count)

  This field is available from API version 65.0 and later.

### AttendeesCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The total number of participants who attended a benefit session.

  This field is available from API version 65.0 and later.

### BenefitScheduleId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The identifier of the benefit schedule that's associated with the benefit session.

  This field is a relationship field.

- **Relationship Name**: BenefitSchedule
- **Relationship Type**: Master-Detail
- **Refers To**: BenefitSchedule

### EndDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The end date and time of the benefit session.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date when the record was last viewed.

### LocationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The default location where the sessions in the benefit schedule take place. This value is the location on the related benefit schedule.

  This field is available from API version 69.0 and later.

  This field is a relationship field.

- **Relationship Name**: Location
- **Relationship Type**: Lookup
- **Refers To**: Location

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the benefit session.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the benefit session record owner.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### SessionLeaderId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The person who leads the sessions in the benefit schedule by default. This value is the session leader on the related benefit schedule.

  This field is available from API version 69.0 and later.

  This field is a polymorphic relationship field.

- **Relationship Name**: SessionLeader
- **Relationship Type**: Lookup
- **Refers To**: Account, User

### StartDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The start date and time of the benefit session.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The status of the benefit session.
- **Possible values**:

  - `Cancelled`
  - `Completed`
  - `Postponed`
  - `Scheduled`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [BenefitSessionFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.html)

  - : Feed tracking is available for the object.

- [BenefitSessionHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
