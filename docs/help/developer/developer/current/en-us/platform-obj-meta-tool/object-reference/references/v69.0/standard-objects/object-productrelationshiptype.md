---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3c7c27ff114f1cc5dc7be467d48f9cbd45a16e8b973094e742e2d770ce4bc95
title: ProductRelationshipType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-productrelationshiptype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrelationshiptype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8a8ee8c93e78d050854d4d061554d4d35d1064ef0494d160456213b2d5ce6ca
products:
  - Salesforce Platform
---
# ProductRelationshipType

Defines the relationship between two sales transaction items. For example, defines a relationship between a bundle and a bundle component.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules
- In version 58.0 and later, this object is available when B2B Commerce, B2C Commerce, or Subscription Management is enabled.
- In version 57.0, this object is available when B2B Commerce or B2C Commerce is enabled.

## Fields

### AssociatedProductRoleCat

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The position category that the associated product plays in the relationship.
- **Possible values:**
  - **AddOnComponent** — AddOnComponent — The associated product is an add-on.
  - **BundleComponent** — BundleComponent — The associated product is part of a bundle.
  - **SetComponent** — SetComponent — The associated product is part of a set.

### GlobalKey

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Introduced:** API version 68.0

### MainProductRoleCat

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The position category that the main product plays in the relationship.
- **Possible values:**
  - **AddOn** — AddOn — The parent of the add-on.
  - **Bundle** — Bundle — The bundle parent.
  - **Set** — Set — The set parent.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the relationship between two product items.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProductRelationshipTypeOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

