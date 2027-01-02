---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebee70c2223ffaa793eb30f6d20f8efdb03039c3b63bec0ba4adc271df0edafc
title: WebCartAdjustmentBasis
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-webcartadjustmentbasis.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcartadjustmentbasis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4e0742eaacc62a20deb53150480662a3cc7cbff9876fd8da81d1ca00e3a32b3
products:
  - Salesforce Platform
---
# WebCartAdjustmentBasis

Coupons that trigger promotions for the cart. When a customer tries to add a coupon to the cart, the store looks for promotions associated with the coupon. If a promotion results in a price adjustment, a WebCartAdjusmentBasis record is created.

## Version

Introduced in API version 54.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available only if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### AdjustmentBasisDetail

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Coupon code for the coupon associated with the promotion.

### AdjustmentBasisReferenceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Foreign key reference to the coupon.

This field is a relationship field.
- **Relationship name:** AdjustmentBasisReference
- **Relationship type:** relationship
- **Refers to:** [Coupon](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-coupon.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the WebCartAdjustmentBasis record.

### WebCartId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the cart.

This field is a relationship field.
- **Relationship name:** WebCart
- **Relationship type:** masterdetail
- **Refers to:** [WebCart](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcart.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WebCartAdjustmentBasisChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

