---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce53adb602b4da8acde011d93da8bbbf3e1af5ee6836e4b43564d7e5e1445504
title: ShippingRateArea
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-shippingratearea.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingratearea.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b70da5b8bac0524c4a651388437f214b3dfb86f75fe5f73d71cf0fb59787c663
products:
  - Salesforce Platform
---
# ShippingRateArea

A designated geographical area that’s available for shipping.

## Version

Introduced in API version 58.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The ShippingRateArea object is available only if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### Countries

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Countries in the shipping rate area.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the shipping rate area.

### Regions

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Reserved for future use.

### ShippingRateGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the shipping rate group

This field is a relationship field.
- **Relationship name:** ShippingRateGroup
- **Relationship type:** masterdetail
- **Refers to:** [ShippingRateGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingrategroup.html)

