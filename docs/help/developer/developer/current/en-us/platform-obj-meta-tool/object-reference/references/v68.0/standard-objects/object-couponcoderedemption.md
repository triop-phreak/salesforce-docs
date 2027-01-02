---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79c9b710064d63f33324b5e87146140b43bade7f0214066d198f87462e640599
title: CouponCodeRedemption
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-couponcoderedemption.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-couponcoderedemption.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b880d30dd1cdcffc2cb852b81fdba4b11b382151812fd1af057135a5e170fe0f
products:
  - Salesforce Platform
---
# CouponCodeRedemption

Tracks each coupon code redemption.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available through the B2B Commerce license. To access this object, the Promotions Coupon Redemption Limit user permission must be assigned.

## Fields

### Buyer

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort
- **Description:** Information about the buyer. Can be any buyer-specific information.

### CouponId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the redeemed coupon.

This field is a relationship field.
- **Relationship name:** Coupon
- **Relationship type:** relationship
- **Refers to:** [Coupon](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-coupon.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Salesforce generated coupon code, such as CCR-000000002. Can’t be edited.

### Transaction

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort
- **Description:** ID of the transaction where the coupon code was redeemed. Must be a valid cart ID.

