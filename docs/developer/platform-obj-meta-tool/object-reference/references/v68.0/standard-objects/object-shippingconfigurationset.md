---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a29b54a8ba521fce286787501786ccd81b33d0992a94425ce1c9849c7c39686c
title: ShippingConfigurationSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-shippingconfigurationset.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingconfigurationset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2321599ef6e55b9ef08bb990552a0e6a309e2a5cb4532da4eafce16f71798131
products:
  - Salesforce Platform
---
# ShippingConfigurationSet

Shipping configuration for a set of products in a store.

## Version

Introduced in API version 58.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The ShippingConfigurationSet object is available only if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### IsDefault

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the shipping configuration is the default `(True)` or not `(False)`.

The default value is `False`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the shipping configuration set.

### ProcessTime

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 61.0
- **Description:** The amount of time to process an order before it is ready to ship.

The default value is `1 Day`.
- **Default value:** 1 Day

### ProcessTimeUnit

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 61.0
- **Description:** Unit of time to process an order.
- **Possible values:**
  - **Days** — Days
  - **Hours** — Hours
  - **Weeks** — Weeks

### TargetRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the target record.

This field is a relationship field.
- **Relationship name:** TargetRecord
- **Relationship type:** relationship
- **Refers to:** [WebStore](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstore.html)

