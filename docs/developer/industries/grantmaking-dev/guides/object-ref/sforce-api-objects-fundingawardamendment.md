---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56aad1d9da2ec417e6dbb9c07576ddecdc112aacdf7afbbcb17f0e783d7636b8
title: FundingAwardAmendment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/grantmaking-dev/guides/object-ref/sforce-api-objects-fundingawardamendment.md
canonical_url: https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-fundingawardamendment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39e1c38bf5026a5b6fb573a8d2cdff5153ed669543b489a4f42bf0537732a952
products:
  - Nonprofit
---

# FundingAwardAmendment

Represents a modification to the scope or finances of a previously approved award. This object is available in API version 57.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and the Manage Funding Awards system permission is assigned to users.

## Fields

### AdjustedAwardAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The actual amount that's approved for adjustment in the funding award amount.

### AdjustedEndDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The actual date of adjustment to the end date of the funding award.

### ApprovalStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the approval status of the requested adjustment.
- **Possible values**:

  - `Approved`
  - `In Review`
  - `New`
  - `Rejected`

### Comments

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The comment about the approval or rejection of the adjustment request.

### ContractId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The amended contract related to this funding award amendment.

  This field is available from API version 59.0 and later.

  This field is a relationship field.

- **Relationship Name**: Contract
- **Relationship Type**: Lookup
- **Refers To**: Contract

### FundingAwardId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The funding award that's associated with the contract that's adjusted.

  This field is a relationship field.

- **Relationship Name**: FundingAward
- **Relationship Type**: Master-Detail
- **Refers To**: FundingAward

### IsSubmitted

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the amendment to the funding award has been submitted (`true`) or not (`false`).

  This field is available from API version 58.0 and later.

- **Default value**: `false`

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
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of amendment for the funding award.

### ProposedAwardAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The amount of adjustment requested in the award amount.

### ProposedEndDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The requested change to the End Date of the funding award.

### Reason

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The reason for the adjustment requested in the contract.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the status of the adjustment request.
- **Possible values**:

  - `Approved`
  - `Draft`
  - `Rejected`
  - `Submitted`

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the type of adjustment.
- **Possible values**:

  - `Administrative`
  - `Amount`
  - `Scope`
  - `Timeline`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.


- [FundingAwardAmendmentFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [FundingAwardAmendmentHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.


