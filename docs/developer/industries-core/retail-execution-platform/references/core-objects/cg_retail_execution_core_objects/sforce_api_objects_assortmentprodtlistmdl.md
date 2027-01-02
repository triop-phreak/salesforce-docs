---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1785d75f2efd20103ffa97f1c24c7a906e0eb3f5c6296726e5ebe3b1ac859c2
title: AssortmentProdtListMdl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_assortmentprodtlistmdl.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assortmentprodtlistmdl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 580ed0ce73b028c4713b57448dbd313f17b77d6afa94ffda91a8ebe239f4ab87
products:
  - Consumer Goods
---
# AssortmentProdtListMdl

Each row specifies the listing module applicable for an assortment product. This record determines the facing and pricing attribute required to ensure a correct product assignment.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssortmentProductId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The related assortment product.

This is a relationship field.

**Relationship Name:** AssortmentProduct

**Relationship Type:** Lookup

**Refers To:** AssortmentProduct

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### RetailListingModuleId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The related retail listing module.

This is a relationship field.

**Relationship Name:** RetailListingModule

**Relationship Type:** Lookup

**Refers To:** RetailListingModule

### TargetFacing

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The target value for the 'Facings' metric in the primary survey.

### TargetPrice

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The target value for the 'Pricing' metric in the primary survey.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AssortmentProdtListMdlHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[AssortmentProdtListMdlOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[AssortmentProdtListMdlShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
