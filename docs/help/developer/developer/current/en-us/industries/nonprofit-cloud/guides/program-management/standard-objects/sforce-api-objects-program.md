---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2f846334c3155c40cbac3b58921fc61e960b451ac6ecce01d4211d5ac336be9
title: Program
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/standard-objects/sforce-api-objects-program.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-program.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1c92d0bb750a203d94788de99061f95dd4322edb14f4c74304cbb46703452df
products:
  - Nonprofit
---

# Program

Represents information about the enrollment and disbursement of benefits in a program. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionPlanTemplateId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The action plan template that's associated with the program.

  This field is a relationship field.

  This field is available from API version 65.0 and later.

- **Relationship Name**: ActionPlanTemplate
- **Refers To**: ActionPlanTemplate

### ActiveEnrolleeCount

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The count of program enrollees with` IsActive` on ProgramEnrollment selected. Data Processing Engine calculates this field if you activate the Program Management Data Processing Engine Definition templates in Setup. You can schedule this calculation to run on a regular basis.

### AdditionalContext

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The additional context about the program.

### CurrentMonthDisbCount

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The count of benefits disbursed in the current month. Data Processing Engine calculates this field if you activate the Program Management Data Processing Engine Definition templates in Setup. You can schedule this calculation to run on a regular basis.

### CurrentYearDisbCount

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The count of benefits disbursed in the current year. Data Processing Engine calculates this field if you activate the Program Management Data Processing Engine Definition templates in Setup. You can schedule this calculation to run on a regular basis.

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the program ends.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the program.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The user who owns the object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### ParentProgramId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The associated parent program.

  This field is available from API version 59.0 and later.

  This field is a relationship field.

- **Relationship Name**: ParentProgram
- **Relationship Type**: Lookup
- **Refers To**: Program

### PreviousMonthDisbCount

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The count of benefits disbursed in the previous month. Data Processing Engine calculates this field if you activate the Program Management Data Processing Engine Definition templates in Setup. You can schedule this calculation to run on a regular basis.

### PreviousYearDisbCount

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The count of benefits disbursed in the previous year. Data Processing Engine calculates this field if you activate the Program Management Data Processing Engine Definition templates in Setup. You can schedule this calculation to run on a regular basis.

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the program begins.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The status of the program.

  This field is accessible if you enabled Data Protection and Privacy in Setup.

- **Possible values**:

  - `Active`
  - `Cancelled`
  - `Completed`
  - `Planned`

### Summary

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The summary of the program.

### TotalEnrolleeCount

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total count of enrollees in the program. Data Processing Engine calculates this field if you activate the Program Management Data Processing Engine Definition templates in Setup. You can schedule this calculation to run on a regular basis.

### UsageType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the usage type of the program.

  Possible value is `ProgramManagement`.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ProgramChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [ProgramFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ProgramHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ProgramOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [ProgramShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
