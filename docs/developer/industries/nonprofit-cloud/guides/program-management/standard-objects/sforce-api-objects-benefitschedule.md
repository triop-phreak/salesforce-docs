---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1a380071dff891323dc0fa24c22128e10190902708ce1be061099f1956d9d95
title: BenefitSchedule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/standard-objects/sforce-api-objects-benefitschedule.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-benefitschedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f819354b2f0de9a8ddd954d1b3ea896c03467e884af22d54f306cd773ccb5f60
products:
  - Nonprofit
---

# BenefitSchedule

Represents information about the plan for delivering the benefit. This object is available in API version 57.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BenefitId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The identifier of the benefit that's associated with the schedule. This field is a relationship field.
- **Relationship Name**: Benefit
- **Relationship Type**: Master-Detail
- **Refers To**: Benefit

### DefaultBenefitQuantity

- **Type**: double
- **Properties**: Create, Filter, Sort, Update
- **Description**: The default quantity of benefit that's provided within a session of benefit schedule.

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The description of the benefit schedule.

### FirstSessionEndDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The date and time when the first session ends in the benefit schedule.

### FirstSessionStartDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The date and time when the first session begins in the benefit schedule.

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
- **Description**: The default location where the sessions in the benefit schedule take place.

  This field is available from API version 69.0 and later.

  This field is a relationship field.

- **Relationship Name**: Location
- **Relationship Type**: Lookup
- **Refers To**: Location

### MaximumParticipantCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The maximum number of participants in a session.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the benefit schedule.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: This field is a polymorphic relationship field.
- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### SessionLeaderId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The person who leads the sessions in the benefit schedule by default.

  This field is available from API version 69.0 and later.

  This field is a polymorphic relationship field.

- **Relationship Name**: SessionLeader
- **Relationship Type**: Lookup
- **Refers To**: Account, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [BenefitScheduleFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.html)

  - : Feed tracking is available for the object.

- [BenefitScheduleHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
