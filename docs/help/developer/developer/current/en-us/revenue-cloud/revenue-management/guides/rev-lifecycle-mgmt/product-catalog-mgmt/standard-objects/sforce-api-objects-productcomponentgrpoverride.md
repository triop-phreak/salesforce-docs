---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e22c013e2a3c01225aa2983b3553faf83dd3156da114b9efb3e459aedd33bf6
title: ProductComponentGrpOverride
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/standard-objects/sforce-api-objects-productcomponentgrpoverride.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productcomponentgrpoverride.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 380bc4cd40726ca7f2c53b0ab0d177d37f3e1b837b98ace5778444af28237397
products:
  - Revenue Cloud
---

# ProductComponentGrpOverride

Represents override information for a Product Component Group. The cardinality of the product component group can be overridden in the context of a product bundle. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Product Catalog Management must be enabled to access this object.

## Fields

### IsExcluded

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the product component group is excluded from the product bundle in the runtime. Excluding a group automatically excludes all child components of the group.

The default value is `false`.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date the product component override record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date the product component override record was last viewed.

### MaxBundleComponents

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The maximum number of components that can be added to a group.

### MinBundleComponents

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The minimum number of components that must be added to a group.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the overridden product component group.

### OverrideContextId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The root bundle product in whose context the group cardinality is overridden.

This field is a polymorphic relationship field.

-   **Relationship Name**: OverrideContext
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the product component group override record.

This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ProductComponentGroupId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the product component group record.

This field is a relationship field.

-   **Relationship Name**: ProductComponentGroup
-   **Relationship Type**: Lookup
-   **Refers To**: ProductComponentGroup

