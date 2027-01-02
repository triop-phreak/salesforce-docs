---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7c7b5a87cc47f0c5a4d27cab3e5f75ac18d521af3df28c3080ef609491eed99
title: ProductUnitOfMeasure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/standard-objects/product-unit-of-measure.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/product-unit-of-measure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25bb6209e9bebc59031cc257c418f78d225e11a9c0c30ca7865fa40e1eb73bc2
products:
  - Industry Solutions
---
# ProductUnitOfMeasure

Represents a unit of measure available for a specific product, including whether it is the product's base unit, its default order unit, and its physical dimensions (volume, weight) for that unit. Used to support multi-UOM ordering and inventory calculations for products in Manufacturing, Automotive, and Consumer Goods Cloud. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

No additional setup or permissions beyond standard object- and field-level security are required.

## Fields

### CurrencyIsoCode

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The ISO code for the currency used in any currency amount fields on this record. Possible values are: AED (UAE Dirham), USD (U.S. Dollar), and every other active currency ISO code configured for the org. The default value is USD.

### GlobalTradeItemNumber

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The Global Trade Item Number (GTIN) that identifies the product at this unit of measure.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The internal organization unit this product-unit-of-measure record applies to. This field is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Refers To:** InternalOrganizationUnit

### IsBaseUnit

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether this unit of measure is the product's base (smallest, indivisible) unit of measure. The default value is false.

### IsDefaultOrderUnit

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether this unit of measure is the default unit used when ordering this product. The default value is false.

### IsOrderable

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the product can be ordered using this unit of measure. The default value is false.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last accessed this record or a related record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last viewed this record.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** The auto-generated name (record identifier) of this product-unit-of-measure record.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The user or queue that owns this record. This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Refers To:** Group, User

### ProductId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The product (Product2) that this unit of measure applies to. This field is a relationship field.

**Relationship Name:** Product

**Refers To:** Product2

### Sequence

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The display or processing order of this unit of measure relative to other units of measure defined for the same product.

### UnitOfMeasureId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The unit of measure (UnitOfMeasure) that this record represents for the product. This field is a relationship field.

**Relationship Name:** UnitOfMeasure

**Refers To:** UnitOfMeasure

### UnitVolume

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The volume of one unit of the product at this unit of measure.

### UnitWeight

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The weight of one unit of the product at this unit of measure.

### UsageType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Indicates the usage context for this unit of measure, such as retail sale. Possible values include Retail.

### VolumeUnitOfMeasureId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The unit of measure used to express this record's UnitVolume. This field is a relationship field.

**Relationship Name:** VolumeUnitOfMeasure

**Refers To:** UnitOfMeasure

### WeightUnitOfMeasureId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The unit of measure used to express this record's UnitWeight. This field is a relationship field.

**Relationship Name:** WeightUnitOfMeasure

**Refers To:** UnitOfMeasure

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [ProductUnitOfMeasureChangeEvent](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/change-event.md): Change events are available for the object.
- [ProductUnitOfMeasureFeed](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/feed.md): Feed tracking is available for the object.
- [ProductUnitOfMeasureHistory](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/history.md): History is available for tracked fields of the object.
- [ProductUnitOfMeasureOwnerSharingRule](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/owner-sharing-rule.md): Sharing rules are available for the object.
- [ProductUnitOfMeasureShare](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/share.md): Sharing is available for the object.
