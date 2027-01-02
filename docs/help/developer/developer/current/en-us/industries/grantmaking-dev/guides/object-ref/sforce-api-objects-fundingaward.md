---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34caa3f8f3df4738c389dcc3e54cc5263fc7483cf71cd204d53fc3907fab62e0
title: FundingAward
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/grantmaking-dev/guides/object-ref/sforce-api-objects-fundingaward.md
canonical_url: https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-fundingaward.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c61dc01d8ffc7fe71939fa08b77248773e10880d0c605669c4f5f8821b89d267
products:
  - Nonprofit
---

# FundingAward

Represents an award given to an individual or organization to facilitate a goal related to the funder’s mission. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and the Manage Funding Awards system permission is assigned to users.

## Fields

### Amount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total award amount.

### ApplicationFormId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The application form associated with the funding award.

  This field is a relationship field.

  This field is available from API version 66.0 and later.

- **Relationship Name**: ApplicationForm
- **Refers To**: ApplicationForm

### AwardNumber

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, Sort
- **Description**: The unique identifier of the funding award in the customer's org.

### AwardeeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The entity related to the funding award. The account can be an organization (business account) or individual (person account) that receives the funding.

  This field is a relationship field.

- **Relationship Name**: Awardee
- **Relationship Type**: Lookup
- **Refers To**: Account

### BudgetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The budget that's used to track the use of the award funding.

  This field is a relationship field.

- **Relationship Name**: Budget
- **Relationship Type**: Lookup
- **Refers To**: Budget

### ContactId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The individual receiving the funding award.

  This field is a relationship field.

- **Relationship Name**: Contact
- **Relationship Type**: Lookup
- **Refers To**: Contact

### ContractId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The contract associated with the funding award.

  This field is available from API version 59.0 and later.

  This field is a relationship field.

- **Relationship Name**: Contract
- **Relationship Type**: Lookup
- **Refers To**: Contract

### DecisionDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time of the decision about the funding award.

### EndDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the contract related to the award ends.

### FundingOpportunityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The funding opportunity that's associated with the award.

  This field is a relationship field.

- **Relationship Name**: FundingOpportunity
- **Relationship Type**: Lookup
- **Refers To**: FundingOpportunity

### IndividualApplicationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The individual application that's related to the award.

  This field is a relationship field.

- **Relationship Name**: IndividualApplication
- **Relationship Type**: Lookup
- **Refers To**: IndividualApplication

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the funding award.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner who owns the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### ParentFundingAwardId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The parent funding award for this funding award.

  This field is a relationship field.

- **Relationship Name**: ParentFundingAward
- **Relationship Type**: Lookup
- **Refers To**: FundingAward

### ProgramId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The program associated with the funding award.

  This field is available from API version 58.0 and later.

  This field is a relationship field.

- **Relationship Name**: Program
- **Relationship Type**: Lookup
- **Refers To**: Program

### StartDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the contract related to the award begins.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the current status of the award.
- **Possible values**:

  - `Active`
  - `Cancelled`
  - `Completed`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.


- [FundingAwardFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [FundingAwardHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [FundingAwardOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [FundingAwardShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
