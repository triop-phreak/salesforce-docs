---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4f6f4e15d72d4daa73c81dcbeacbbd067a5e1b7771e1dfd4853e24a17cdf719
title: OpportunitySplit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-opportunitysplit.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitysplit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18af4f7537750d9a79ffdd387d9095986f38f15a33fa47d10b43ea25c27733dd
products:
  - Salesforce Platform
---
# OpportunitySplit

OpportunitySplit credits one or more opportunity team members with a portion of the opportunity amount.

## Version

Introduced in API version 16.0.

This object is available in API version 16.0 and later for pilot customers, and version 28.0 and later for others.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ArchivedTerritoryName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** The name of the associated territory that’s on an archived territory model. If the OpportunityLineItemSplit isn’t associated with a territory on an archived territory model, the field value is null.

### HasOpportunityLineItemSplit

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 57.0
- **Description:** Read-only. Indicates whether the opportunity split has a split on the opportunity line item level (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### OpportunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the opportunity for which the split is being created.

This field is a relationship field.
- **Relationship name:** Opportunity
- **Relationship type:** masterdetail
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### Split

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Read-only. Automatically generated number identifying the split within the opportunity.

### SplitAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Monetary amount of the split.

Label is `Split Amount`.

### SplitNote

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Enter any notes or comments about the split. The character limit is 255.

Label is `Split Note`.

### SplitOwnerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The opportunity owner.

This field is a relationship field.
- **Relationship name:** SplitOwner
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### SplitPercentage

- **Type:** percent
- **Properties:** Create, Filter, Sort, Update
- **Description:** Split percentage that this team member receives. If the split type is validated to a 100% total, this number can range from 0 to 100. If the total isn’t validated, this number can range from 0 to 1,000.

Label is `Split (%)`.

### SplitTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Auto-generated, numeric ID for the split type defined by the OpportunitySplitType object.

If this field is blank, the system automatically specifies the default split type for the opportunity amount, which is validated to 100%.

This field is a relationship field.
- **Relationship name:** SplitType
- **Relationship type:** relationship
- **Refers to:** [OpportunitySplitType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitysplittype.html)

### Territory2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** ID of the associated territory. This field is a relationship field, and is available in API version 62.0 and later.
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

## Usage

Use the OpportunitySplit object to manage splits for an opportunity.

If you change the opportunity owner using the API, the old owner remains on the opportunity team with either Read-only access, or the level of access specified in your organization-wide defaults.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OpportunitySplitChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

- [OpportunitySplitHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md): Introduced in API version 59.0.

