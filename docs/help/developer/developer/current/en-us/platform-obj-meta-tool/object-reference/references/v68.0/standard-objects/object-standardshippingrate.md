---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b463734295dc30ae56be89c31ac23f828d6c7bb370790d9280da129a3da7dd6
title: StandardShippingRate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-standardshippingrate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-standardshippingrate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 478135b31f21b8c7ec2687f3c2502478669b0c756a94964628916e5f3eedd615
products:
  - Salesforce Platform
---
# StandardShippingRate

Standard shipping rate for a store.

## Version

Introduced in API version 58.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The StandardShippingRate object is available only if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### ConditionFactor

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Conditions that affect the shipping rate.
- **Possible values:**
  - **OrderPriceFactor** — OrderPriceFactor — Condition based on the order price value.
  - **OrderWeightFactor** — OrderWeightFactor — Condition based on delivery weight. This value is available in API version 62.0 and later.

### ConditionRangeMax

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Maximum value of the shipping rate condition.

### ConditionRangeMin

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Minimum value of the shipping rate condition. This value can't be negative.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the standard shipping rate.

### Price

- **Type:** currency
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update
- **Description:** Price of standard shipping.
- **Default value:** 0

### ShippingCarrierMethodId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** ID of the shipping service carrier method.

This field is a relationship field.
- **Relationship name:** ShippingCarrierMethod
- **Relationship type:** relationship
- **Refers to:** [ShippingCarrierMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingcarriermethod.html)

### ShippingZoneId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the shipping zone.

This field is a relationship field.
- **Relationship name:** ShippingZone
- **Relationship type:** masterdetail
- **Refers to:** [ShippingRateArea](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingratearea.html)

### TransitTimeMax

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 61.0
- **Description:** Maximum value of the shipping transit time.

### TransitTimeMin

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 61.0
- **Description:** Minimum value of the shipping transit time. This value can't be negative.

### TransitTimeUnit

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 61.0
- **Description:** Unit of value for shipping transit time.
- **Possible values:**
  - **Days** — Days
  - **Hours** — Hours
  - **Weeks** — Weeks

### WeightUnit

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 62.0
- **Description:** Unit of measurement for the weight of the cart items.
- **Possible values:**
  - **Grams** — Grams
  - **Kilograms** — Kilograms
  - **Ounces** — Ounces
  - **Pounds** — Pounds

