---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba5a428a67cd65a728a7c8cc632ae5df89bc1df8cb4eeb87d0a8c05a5b72c8f2
title: ShippingRateGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-shippingrategroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingrategroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14879fbc3b73fad3be66d3cee5262de22ca80c333fd678d41e3ad9d4487d7997
products:
  - Salesforce Platform
---
# ShippingRateGroup

Available shipping rates based on shipping destination.

## Version

Introduced in API version 58.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The ShippingRateGroup object is available only if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the shipping rate group.

### ShippingProfileId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the shipping profile.

This field is a relationship field.
- **Relationship name:** ShippingProfile
- **Relationship type:** masterdetail
- **Refers to:** [ShippingConfigurationSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingconfigurationset.html)

