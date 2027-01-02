---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7ce911f2c4ea8fff02f390cd532418f6a587e298e67f1189b38189952561b35
title: OutcomeActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/grantmaking-dev/guides/object-ref/npc-grantmaking-outcomeactivity.md
canonical_url: https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/npc-grantmaking-outcomeactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5f68e80cacc6712b6b7a5d36070cef67a644dee60c8d0fc9662d8b922d7c595
products:
  - Nonprofit
---

# OutcomeActivity

Represents a junction between an outcome and the object that's related to the activity undertaken by an organization to achieve that outcome. This object is available in API version 59.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available in products:

- That include the Outcome Management and Grantmaking licenses.
- Where Outcome Management and Grantmaking are enabled.
- The Manage Applications, Manage Funding Awards, Manage Outcomes, and Use Grantmaking system permissions are assigned to users.

## Fields

### BenefitId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The benefit that's associated with the outcome.

  This field is a relationship field.

- **Relationship Name**: Benefit
- **Relationship Type**: Lookup
- **Refers To**: Benefit

### FundingAwardId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The funding award that's associated with the outcome.

  This field is a relationship field.

- **Relationship Name**: FundingAward
- **Relationship Type**: Lookup
- **Refers To**: FundingAward

### FundingOpportunityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The funding opportunity that's associated with the outcome.

  This field is a relationship field.

- **Relationship Name**: FundingOpportunity
- **Relationship Type**: Lookup
- **Refers To**: FundingOpportunity

### GoalDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The goal definition that's associated with the outcome. This field is available from API version 60.0 and later.

  This field is a relationship field.

- **Relationship Name**: GoalDefinition
- **Relationship Type**: Lookup
- **Refers To**: GoalDefinition

### IndividualApplicationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The individual application that's associated with the outcome.

  This field is a relationship field.

- **Relationship Name**: IndividualApplication
- **Relationship Type**: Lookup
- **Refers To**: IndividualApplication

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
- **Description**: The name of the outcome activity.

### OutcomeActivityType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Specifies the type of activity that’s associated with the outcome
- **Possible values**:

  - `Benefit`
  - `Goal Definition` This value is available from API version 60.0 and later.
  - `Program`

### OutcomeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The outcome that's associated with the outcome.

  This field is a relationship field.

- **Relationship Name**: Outcome
- **Relationship Type**: Master-detail
- **Refers To**: Outcome (the master object)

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
