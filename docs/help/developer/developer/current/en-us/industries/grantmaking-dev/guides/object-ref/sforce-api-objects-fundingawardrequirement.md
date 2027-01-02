---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d0e4ff4fc67dc4da899e82805140a6694dd2338125274346a19e8fc0723724e
title: FundingAwardRequirement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/grantmaking-dev/guides/object-ref/sforce-api-objects-fundingawardrequirement.md
canonical_url: https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-fundingawardrequirement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7d28eda6a921a9bf9cc1f57aa209b84a59936978cf3a3225c0acd5e4a46fb59
products:
  - Nonprofit
---

# FundingAwardRequirement

Represents a deliverable or milestone for a funding award or funding disbursement. This object is available in API version 57.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and the Manage Funding Awards system permission is assigned to users.

## Fields

### ActionPlanTemplateId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The action plan template that's related to the funding award requirement and that's used for funding requirement forms.

  This field is a relationship field.

  This field is available from API version 64.0 and later.

- **Relationship Name**: ActionPlanTemplate
- **Refers To**: ActionPlanTemplate

### ApprovalStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the approval status the information that's submitted against the requirements.
- **Possible values**:

  - `Approved`
  - `In Review`
  - `New`
  - `Rejected`

### AssignedContactId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The contact who is responsible for submitting the requirement.

  This field is a relationship field.

- **Relationship Name**: AssignedContact
- **Relationship Type**: Lookup
- **Refers To**: Contact

### AssignedUserId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The user who submits the funding requirement.

  This field is a relationship field.

- **Relationship Name**: AssignedUser
- **Relationship Type**: Lookup
- **Refers To**: User

### Description

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The description of the funding requirement.

### DueDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The last date and time of submitting the requirement.

### FundingAwardId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Funding award that's associated with the funding requirement.

  This field is a relationship field.

- **Relationship Name**: FundingAward
- **Relationship Type**: Master-Detail
- **Refers To**: FundingAward

### FundingDisbursementId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The funding disbursement that's associated with the requirement. The funds are disbursed only after the requirements are fulfilled.

  This field is a relationship field.

- **Relationship Name**: FundingDisbursement
- **Relationship Type**: Lookup
- **Refers To**: FundingDisbursement

### IsSubmitted

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the requirement for the funding award has been submitted (`true`) or not (`false`).

  This field is available from API version 58.0 and later.

- **Default value**: `false`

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
- **Description**: The name of the funding requirement.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the status of the funding requirement.
- **Possible values**:

  - `Approved`
  - `Delayed`
  - `In Progress`
  - `Open`
  - `Rejected`
  - `Submitted`

### SubmittedDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The actual date and time when the requirement was submitted.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the type of funding requirement.
- **Possible values**:

  - `Combined Report`
  - `Contract`
  - `Financial Report`
  - `Narrative Report`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.


- [FundingAwardRequirementFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [FundingAwardRequirementHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.


- [FundingAwardRqmtSectionOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.
