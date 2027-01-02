---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15ef128beae1770cc5b6d3459671090cee55c13c81851a5517c888f774760047
title: AssortmentProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/standard-objects/assortment-product.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/assortment-product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d1a47d4c4ac92e559c3575afd8c9d0850930afa4a11bf66a4a123ee0daa3e4d
products:
  - Industry Solutions
---
# AssortmentProduct

Represents a single product's membership within an Assortment, including product-specific attributes such as target facing, target price, default order quantity, and the active date range for that product within the assortment. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Available only in orgs with Consumer Goods Cloud or Retail Execution features enabled.

## Fields

### AccountProductNumber

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** An account-specific identifying number or code for the product within this assortment.

### AssortmentId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the parent Assortment record this product belongs to. This field is a relationship field. It's the master in a master-detail relationship.

**Relationship Name:** Assortment

**Refers To:** Assortment

### CurrencyIsoCode

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** ISO code for the currency of this record. Possible values are: AED (UAE Dirham), USD (U.S. Dollar), and every other active currency ISO code configured for the org. The default value is USD.

### DefaultOrderQuantity

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The default quantity of this product to use when it's added to an order from this assortment.

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date on which this product stops being part of the assortment.

### IsFavorite

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether this product is flagged as a favorite within the assortment. The default value is false.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last accessed a record related to this assortment product.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last viewed this record.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** An auto-generated name for the assortment product record.

### PriorityProductType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Categorizes the priority or role of this product within the assortment (for example, a must-stock or featured item).

### ProductId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The ID of the Product2 record included in the assortment. This field is a relationship field.

**Relationship Name:** Product

**Refers To:** Product2

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date on which this product becomes part of the assortment.

### TargetFacing

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The target number of facings (shelf positions) for this product at a location.

### TargetPrice

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The target selling price for this product within the assortment.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [AssortmentProductChangeEvent](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/change-event.md): Change events are available for the object.
- [AssortmentProductFeed](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/feed.md): Feed tracking is available for the object.
- [AssortmentProductHistory](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/history.md): History is available for tracked fields of the object.
- [AssortmentProductOwnerSharingRule](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/owner-sharing-rule.md): Sharing rules are available for the object.
- [AssortmentProductShare](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/share.md): Sharing is available for the object.
