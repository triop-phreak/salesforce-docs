---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c400311543ca9ec9a9c80f0e14635f5021754a87c0d1c4fd8cc0f9466eef1f5
title: BuyerGroupPricebook
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-buyergrouppricebook.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyergrouppricebook.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71fdce11d67ec1eaa4fd8a3599e2de048dfc95a2cd935f2fe9ad1816f163554c
products:
  - Salesforce Platform
---

# BuyerGroupPricebook

Represents a buyer group price book used in Lightning B2B Commerce.

## Version

Introduced in API version 46.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The BuyerGroupPricebook object is available only if the B2B Commerce license is enabled.

## Fields

### BuyerGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the buyer group that the price book record is assigned to.
- **Relationship name:** BuyerGroup
- **Relationship type:** masterdetail
- **Refers to:** [BuyerGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyergroup.html)

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Determines whether the BuyerGroupPricebook is active (`true`) or not (`false`). Default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Buyer Group Price Book record.

### Pricebook2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the price book assigned to the buyer group.
- **Relationship name:** Pricebook2
- **Relationship type:** relationship
- **Refers to:** [Pricebook2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebook2.html)

### Priority

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The sequential priority used to determine the price of a product. This field is only available for web stores that use the **Priority** pricing strategy.

## Usage

Use the BuyerGroupPricebook object to assign a price book to a set of buyer users. Assigning a price book to a buyer group allows buyers within that buyer group to retrieve product prices from the price book. When a buyer has multiple price book assignments, including multiple prices for the same product, the store Pricing Strategy determines the price.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BuyerGroupPricebookFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

