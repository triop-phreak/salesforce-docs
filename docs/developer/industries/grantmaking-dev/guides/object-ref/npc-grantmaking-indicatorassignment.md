---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06c36d64bed51b85f941159b09cb1937f63bea84a01602da9adf9a65fb70668e
title: IndicatorAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/grantmaking-dev/guides/object-ref/npc-grantmaking-indicatorassignment.md
canonical_url: https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/npc-grantmaking-indicatorassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14deb2f9bd23df7bafdc8df06f6a39bff02cefdcda8928ca0805b4bfc0bb300d
products:
  - Nonprofit
---

# IndicatorAssignment

Represents the assignment of an indicator definition that's used to measure the performance of an outcome or a related activity This object is available in API version 59.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available in products:

- That include the Outcome Management and Grantmaking licenses.
- Where Outcome Management and Grantmaking are enabled.
- The Manage Applications, Manage Funding Awards, Manage Outcomes, and Use Grantmaking system permissions are assigned to users.

## Fields

### FundingAwardId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The funding award that the indicator assignment measures.

  This field is a relationship field.

- **Relationship Name**: FundingAward
- **Relationship Type**: Lookup
- **Refers To**: FundingAward

### FundingOpportunityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The funding opportunity that the indicator assignment measures.

  This field is a relationship field.

- **Relationship Name**: FundingOpportunity
- **Relationship Type**: Lookup
- **Refers To**: FundingOpportunity

### IndicatorAssignmentType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Specifies the object that the indicator assignment measures.
- **Possible values**:

  - `Outcome`
  - `Program`

### IndicatorDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The indicator definition that's associated with the indicator assignment.

  This field is a relationship field.

- **Relationship Name**: IndicatorDefinition
- **Relationship Type**: Master-detail
- **Refers To**: IndicatorDefinition (the master object)

### IndividualApplicationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The individual application that the indicator assignment measures.

  This field is a relationship field.

- **Relationship Name**: IndividualApplication
- **Relationship Type**: Lookup
- **Refers To**: IndividualApplication

### IntendedDirection

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the intended direction of change in the behavior, knowledge, skills, status, or level of functioning that's detailed in the parent indicator definition.
- **Possible values**:

  - `Decrease`
  - `Increase`
  - `Maintain`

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
- **Description**: The name of the indicator assignment.

### OutcomeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The outcome that the indicator assignment measures.

  This field is a relationship field.

- **Relationship Name**: Outcome
- **Relationship Type**: Lookup
- **Refers To**: Outcome

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The owner of this indicator assignment.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### ProgramId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The program that the indicator assignment measures.

  This field is a relationship field.

- **Relationship Name**: Program
- **Relationship Type**: Lookup
- **Refers To**: Program

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Specifies the status of the indicator assignment.
- **Possible values**:

  - `Active`
  - `Canceled`
  - `Completed`
  - `Planned`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [IndicatorAssignmentFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [IndicatorAssignmentHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [IndicatorAssignmentOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [IndicatorAssignmentShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
