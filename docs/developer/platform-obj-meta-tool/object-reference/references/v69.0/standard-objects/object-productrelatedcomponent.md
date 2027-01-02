---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 324c3be6d8df74a8ff9c31f75fd7ef71a89ebf0591461da851a15f2ccd5ba9dc
title: ProductRelatedComponent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-productrelatedcomponent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrelatedcomponent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 723d77b30ac7df8522f3feef5bec0824493b94a0db926a413982fb5c4f0c22e9
products:
  - Salesforce Platform
---
# ProductRelatedComponent

Represents a product that is included in a product bundle, a set, or a product and an add-on.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- In version 58.0 and later, this object is available when B2B Commerce, B2C Commerce, Industries Automotive, Industries EPC, or Subscription Management is enabled.
- In version 57.0, this object is available when B2B Commerce, B2C Commerce, or Industries Automotive is enabled.

## Fields

### ChildProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Relationship name:** ChildProduct
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ChildProductRole

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort

### ChildSellingModelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** ChildSellingModel
- **Relationship type:** relationship
- **Refers to:** [ProductSellingModel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productsellingmodel.html)

### DoesBundlePriceIncludeChild

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### IsComponentRequired

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### IsDefaultComponent

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### IsQuantityEditable

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### MaxQuantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### MinQuantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Product Related Component.

### ParentProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** ParentProduct
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ParentProductRole

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort

### ParentSellingModelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Relationship name:** ParentSellingModel
- **Relationship type:** relationship
- **Refers to:** [ProductSellingModel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productsellingmodel.html)

### ProductComponentGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** ProductComponentGroup
- **Relationship type:** relationship
- **Refers to:** [ProductComponentGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcomponentgroup.html)

### ProductRelationshipTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** ProductRelationshipType
- **Relationship type:** relationship
- **Refers to:** [ProductRelationshipType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrelationshiptype.html)

### Quantity

- **Type:** double
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update

### QuantityScaleMethod

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### QuoteVisibility

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 64.0

### Sequence

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProductRelatedComponentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [ProductRelatedComponentOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

