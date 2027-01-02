---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3819e97c727a3c723d6cd8d2a91808ad4b57910db638bb1e0de8e720cc51d26
title: ProductCatalog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_productcatalog.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_productcatalog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0a527963530ebdd3fe2bde16c1b78ec2aa459f7b3ab003be75ea83493f19d3f
products:
  - Consumer Goods
---
# ProductCatalog

The container that holds a Product Category hierarchy.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CatalogType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The category of an entry in the catalog. These categories can be customized. Examples include: sellable products, services, parts, technical services, or technical resources.

### Code

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A unique ID associated with the catalog. Maximum size is 80 alphanumeric characters.

### Description

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The description of the category.

### EffectiveEndDate

**Type:** dateTime

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date after which the catalog is unavailable to end users.

### EffectiveStartDate

**Type:** dateTime

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date on which the catalog is available to end users.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Name of the ProductCatlog record.

### NumberOfCategories

**Type:** int

**Properties:** Filter, Group, Nillable, Sort

**Description:** Number of ProductCategory records assigned to this ProductCatalog record.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The ID of the owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### Status

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The lifecycle state of the catalog. Possible values include: Draft, Active, Inactive

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[ProductCatalogHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[ProductCatalogOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[ProductCatalogShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
