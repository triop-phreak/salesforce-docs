---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 152ef44c4bda44081b6370c89335e4b5e190ec67ac18ebcf730a2f45bc6ab1de
title: OutcomeActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/outcome-management/object-reference/outcome-management-apis-outcomeactivity.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/outcome-management-apis-outcomeactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a681df3c26e4f8ba4ffcc844e66a8ce5dfac5d762b7f79698c44c359c0c96b0
products:
  - Nonprofit
---

# OutcomeActivity

Represents a junction between Outcome and the object that's related to the activity undertaken by an organization to achieve that outcome. This object is available in API version 59.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available in products that include the Outcome Management license where Outcome Management is enabled and the Manage Outcomes system permission is assigned to users.

## Fields

### ApplicationFormId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The application form associated with the funding award.

  This field is a relationship field.

  This field is available from API version 67.0 and later.

- **Relationship Name**: ApplicationForm
- **Refers To**: ApplicationForm

### BenefitId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The benefit that's associated with the outcome.

  This field is a relationship field.

- **Relationship Name**: Benefit
- **Relationship Type**: Lookup
- **Refers To**: Benefit

### GoalDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The goal definition that's associated with the outcome. This field is available from API version 60.0 and later.

  This field is a relationship field.

- **Relationship Name**: GoalDefinition
- **Relationship Type**: Lookup
- **Refers To**: GoalDefinition

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Date and time when a user last referenced this outcome activity.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Date and time when a user last viewed this outcome activity.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the outcome activity.

### OutcomeActivityType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The type of activity that's associated with the outcome, such as program, benefit.
- **Possible values**:

  - `Benefit`
  - `Goal Definition` This value is available from API version 60.0 and later.
  - `Program`

### OutcomeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The outcome that's associated with the outcome activity.

  This field is a relationship field.

- **Relationship Name**: Outcome
- **Relationship Type**: Master-Detail
- **Refers To**: Outcome

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The owner of the record.

  This field is a polymorphic relationship field.

  This field is available from API version 63.0 and later.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ProgramId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The program that's associated with the outcome.

  This field is a relationship field.

- **Relationship Name**: Program
- **Relationship Type**: Lookup
- **Refers To**: Program

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [OutcomeActivityShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.

- [OutcomeActivityOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [OutcomeActivityFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [OutcomeActivityHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
