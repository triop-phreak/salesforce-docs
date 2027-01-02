---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9a92ac13aff73caf0682963eb92aa1164082e195ae2711096712a7a1e99abf9
title: OpportunityRelatedDeleteLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-opportunityrelateddeletelog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityrelateddeletelog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e2b6805febd24716660fa76d70fcdb7424eb319d8af715d3f73bcdad608e07b
products:
  - Salesforce Platform
---
# OpportunityRelatedDeleteLog

Represents an audit log of the deletion of opportunity-related child records, such as opportunity team members, product splits, or opportunity splits.

## Version

Introduced in API version 59.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### DataType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Data type of the field that was deleted.
- **Possible values:**
  - **Double** — Double
  - **DynamicEnum** — DynamicEnum
  - **EntityId** — EntityId
  - **StaticEnum** — StaticEnum
  - **Text** — Text

### DeleteLog

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

### FieldName

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The name of the field that was deleted.
- **Possible values:**
  - **OpportunityLineItemSplit.SplitOwnerId** — OpportunityLineItemSplit.SplitOwnerId
  - **OpportunityLineItemSplit.SplitPercentage** — OpportunityLineItemSplit.SplitPercentage
  - **OpportunityLineItemSplit.SplitTypeId** — OpportunityLineItemSplit.SplitTypeId
  - **OpportunitySplit.SplitOwnerId** — OpportunitySplit.SplitOwnerId
  - **OpportunitySplit.SplitPercentage** — OpportunitySplit.SplitPercentage
  - **OpportunitySplit.SplitTypeId** — OpportunitySplit.SplitTypeId
  - **OpportunityTeamMember.TeamMemberRole** — OpportunityTeamMember.TeamMemberRole
  - **OpportunityTeamMember.UserId** — OpportunityTeamMember.UserId
  - **Product2.Name** — Product2.Name

### OpportunityId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Required. ID of the associated opportunity.

This field is a relationship field.
- **Relationship name:** Opportunity
- **Relationship type:** masterdetail
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### Parent

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the record that was deleted. Records with the same Parent text indicate that the value shown in the Value field came from the same record that was previously deleted. Refer to the FieldName field to see which field is being tracked.

### SobjectType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The object that’s being recorded for this row of data.
- **Possible values:**
  - **OpportunityLineItemSplit** — OpportunityLineItemSplit
  - **OpportunitySplit** — OpportunitySplit
  - **OpportunityTeamMember** — OpportunityTeamMember

### Value

- **Type:** anytype
- **Properties:** Nillable, Sort
- **Description:** The value of the field that was deleted.

