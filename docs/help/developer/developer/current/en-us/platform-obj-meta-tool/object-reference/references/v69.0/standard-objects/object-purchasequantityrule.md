---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc6cd4cec0ca5e21dd3ee36375062ef511eaaf1152cdbcc80eefccbc406dff75
title: PurchaseQuantityRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-purchasequantityrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-purchasequantityrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: edca2117e78b630a95797216b01b9190977668f8890a6f933af293f4f96be67a
products:
  - Salesforce Platform
---
# PurchaseQuantityRule

Represents a rule that restricts the quantity of a product that can be purchased. The rule can be an increment, minimum, or maximum rule.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The PurchaseQuantityRule object is available only if the B2B Commerce license is enabled.

## Fields

### Increment

- **Type:** double
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update
- **Description:** Quantity of product that can be added with each increase.

### Maximum

- **Type:** double
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update
- **Description:** Maximum quantity that can be purchased.

### Minimum

- **Type:** double
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update
- **Description:** Minimum quantity that can be purchased.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the purchase quantity rule.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PurchaseQuantityRuleHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [PurchaseQuantityRuleFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

