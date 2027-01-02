---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5183217835d1404448b350e01f5d260b1dd91fd4fc3920751bd4a8bd85a9e9f7
title: ShippingConfigSetProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-shippingconfigsetproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingconfigsetproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 365dff53fc0c6f527f7d33db329dbc2df3c97f5006bb2ac7276fe66626e9e9ed
products:
  - Salesforce Platform
---
# ShippingConfigSetProduct

Represents a product associated with a shipping configuration.

## Version

Introduced in API version 61.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The ShippingConfigSetProduct object is available only if you've a B2B Commerce or D2C Commerce license and the MultipleShippingProfile org perm is enabled.

## Fields

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the shipping configuration set product record.

### Product2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the Product2 record that is associated with shipping configuration set record.

This field is a relationship field.
- **Relationship name:** Product2
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ShippingProfileId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the shipping profile.

This field is a relationship field.
- **Relationship name:** ShippingProfile
- **Relationship type:** masterdetail
- **Refers to:** [ShippingConfigurationSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingconfigurationset.html)

