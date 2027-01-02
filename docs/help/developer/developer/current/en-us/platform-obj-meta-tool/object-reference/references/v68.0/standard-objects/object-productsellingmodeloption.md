---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa6e449bfa1fbc66338e8e7376957678eb19f3ffc392ec07cb7894fbbaf1cfe3
title: ProductSellingModelOption
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-productsellingmodeloption.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productsellingmodeloption.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9dc5c2e30e13c785046317c4320efe6a11e4785cc8781b8210211de99adf2dc2
products:
  - Salesforce Platform
---
# ProductSellingModelOption

A junction object between Product Selling Model and Product2.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available when Subscription Management or Commerce Subscriptions is enabled. Some fields require Industries EPC to be enabled.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 60.0
- **Description:** The description of the product selling model option.

### DisplayName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The name of the product selling model option to display to customers.

### Increment

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Description:** The number of pricing term units that can be used to increase a subscription term.

### Maximum

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Description:** The maximum number of pricing term units for a subscription term.

### Minimum

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Description:** The minimum number of pricing term units for a subscription term.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the product selling model.

### Product2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the Product2 record associated with this ProductSellingModelOption record.

This is a relationship field.
- **Relationship name:** Product2
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ProductSellingModelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the ProductSellingModel record associated with this ProductSellingModelOption record.

This is a relationship field.
- **Relationship name:** ProductSellingModel
- **Relationship type:** masterdetail
- **Refers to:** [ProductSellingModel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productsellingmodel.html)

### ProrationPolicyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the ProrationPolicy record associated with this ProductSellingModelOption record.

This is a relationship field.
- **Relationship name:** ProrationPolicy
- **Relationship type:** relationship
- **Refers to:** [ProrationPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prorationpolicy.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProductSellingModelOptionChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 67.0.

- [ProductSellingModelOptionOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

