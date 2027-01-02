---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53bd6a3c6fbade2e81a031f7ed6a76c49177b30511d3d8f6596356a05f1166cd
title: OpportunityLineItemSplit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-opportunitylineitemsplit.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitylineitemsplit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed72558d05757b364a6fa798b5e1c170ea2e5d59f9b2ce4f021a29f319ab69ed
products:
  - Salesforce Platform
---
# OpportunityLineItemSplit

Represents information about an opportunity product split, including percentages, amounts, and owner.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Before creating OpportunityLineItemSplit records, enable Team Selling, set up opportunity splits, and enable product splits on at least one opportunity split type in Setup.

## Fields

### ArchivedTerritoryName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** The name of the associated territory that’s on an archived territory model. If the OpportunityLineItemSplit isn’t associated with a territory on an archived territory model, the field value is null.

### OpportunityLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the associated parent OpportunityLineItem. This field is a relationship field.
- **Relationship name:** OpportunityLineItem
- **Relationship type:** masterdetail
- **Refers to:** [OpportunityLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitylineitem.html)

### Split

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Read-only. Automatically generated number identifying the split within the opportunity.

### SplitAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The amount or value of the split.

### SplitNote

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Optional text about the split.

### SplitOwnerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the user who is the owner of the split. This field is a relationship field.
- **Relationship name:** SplitOwner
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### SplitPercentage

- **Type:** percent
- **Properties:** Create, Filter, Sort, Update
- **Description:** The percentage of the OpportunityLineItem's value that the split represents.

### SplitTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the associated OpptyLineItemSplitType. This field is a relationship field.
- **Relationship name:** SplitType
- **Relationship type:** relationship
- **Refers to:** [OpptyLineItemSplitType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opptylineitemsplittype.html)

### Territory2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** ID of the associated territory. This field is a relationship field, and is available in API version 62.0 and later.
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

## Usage

Use the OpportunityLineItemSplit object to manage opportunity product splits for an opportunity.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OpportunityLineItemSplitHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md): Introduced in API version 59.0.

