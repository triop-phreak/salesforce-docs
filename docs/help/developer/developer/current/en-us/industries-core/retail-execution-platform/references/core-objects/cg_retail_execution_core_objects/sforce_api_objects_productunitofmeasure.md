---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17b1257009377ad0a02da45428483af9e8d9f3484b9a654f09bb03a9dd2c7afc
title: ProductUnitOfMeasure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_productunitofmeasure.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_productunitofmeasure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f99d30447114c664bd38c5f6be6f8d8db4c4138774bdeba49a84acb0941a7d74
products:
  - Consumer Goods
---
# ProductUnitOfMeasure

Each row represents a product's unit of measure (for example, case or pallet) and its relationship to the base unit, letting users define specific rules and conversion factors for ordering, sales, and logistics.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### GlobalTradeItemNumber

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The global trade item number of the product. This information is interfaced from an ERP system.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The internal organization unit associated with the product.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsBaseUnit

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the unit of measure is the consumer unit of the product.

### IsDefaultOrderUnit

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the unit of measure is the default order unit of the product.

### IsOrderable

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the unit of measure can be used for orders.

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

### ProductId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The product to which the unit of measure is related.

This is a relationship field.

**Relationship Name:** Product

**Relationship Type:** Lookup

**Refers To:** Product2

### Sequence

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The sequence number assigned to the unit of measure.

### UnitOfMeasureId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The unit of measure to which the product is related.

This is a relationship field.

**Relationship Name:** UnitOfMeasure

**Relationship Type:** Lookup

**Refers To:** UnitOfMeasure

### UnitVolume

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The physical volume measurement for the unit of measure.

### UnitWeight

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The physical weight measurement for the unit of measure.

### UsageType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the business process of the record.

Possible values are:

-   `Retail`

### VolumeUnitOfMeasureId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The unit of measure for the volume.

This is a relationship field.

**Relationship Name:** VolumeUnitOfMeasure

**Relationship Type:** Lookup

**Refers To:** UnitOfMeasure

### WeightUnitOfMeasureId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The unit of measure is used to express the weight, such as kilograms (kgs) or grams (gms).

This is a relationship field.

**Relationship Name:** WeightUnitOfMeasure

**Relationship Type:** Lookup

**Refers To:** UnitOfMeasure

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[ProductUnitOfMeasureHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[ProductUnitOfMeasureOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[ProductUnitOfMeasureShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
