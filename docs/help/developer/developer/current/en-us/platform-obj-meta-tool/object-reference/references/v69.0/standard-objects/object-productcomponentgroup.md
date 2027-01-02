---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17fec38f3efd66d247ed5debda5edabc93c50d31b08646b10c8bca07ffc79f47
title: ProductComponentGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-productcomponentgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcomponentgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be3937a99e8cd1a941ceb212382fbe0c45ef5efcb0b16d8394db5417cd573f5f
products:
  - Salesforce Platform
---
# ProductComponentGroup

Represents the logical grouping of associated products in a bundle and the products’ arrangement policy (group cardinality).

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available when Industries EPC or Subscription Management is enabled.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 57.0
- **Description:** Describes the group items of a product bundle feature. For example, a group’s contents can be the associated products that accompany a main product in a bundle.

### MaxBundleComponents

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The maximum number of associated products allowed in a group.

### MinBundleComponents

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The minimum number of associated products allowed in a group.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the product component group. Maximum length is 255 characters (of any type).

### ParentProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The unique identifier associated with the main product record.

This field is a relationship field.
- **Relationship name:** ParentProduct
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### Sequence

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 57.0
- **Description:** Determines the arrangement of the order products when configuring a bundle or set.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProductComponentGroupHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ProductComponentGroupFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ProductComponentGroupChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 67.0.

- [ProductComponentGroupOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

