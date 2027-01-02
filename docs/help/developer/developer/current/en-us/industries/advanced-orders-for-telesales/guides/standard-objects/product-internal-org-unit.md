---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f85e039bb5f6250e6f1a0aa91102be6235a42ef495271fa7c4ba202941efb69
title: ProductInternalOrgUnit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/standard-objects/product-internal-org-unit.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/product-internal-org-unit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2cd8139ff8a2c698b4d8ed1897b47f75fa2dc00a47b2b6a4d18a4cd702bc88dc
products:
  - Industry Solutions
---
# ProductInternalOrgUnit

Represents the assignment of a product to an internal organization unit (such as a store, warehouse, or distribution center), tracking the product's lifecycle phase and key planning/sales dates within that organizational unit. Used by Manufacturing, Automotive, and Consumer Goods Cloud to manage per-location product lifecycle and merchandising planning. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Available only in orgs with Manufacturing Cloud, Automotive Cloud, or Consumer Goods Cloud features (including Inventory Management and Location/Assortment management) enabled.

## Fields

### CurrencyIsoCode

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The ISO code for the currency used in any currency amount fields on this record. Possible values are: AED (UAE Dirham), USD (U.S. Dollar), and every other active currency ISO code configured for the org. The default value is USD.

### DeliveryPhaseEndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date the delivery lifecycle phase ends for this product at this internal organization unit.

### DeliveryPhaseStartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date the delivery lifecycle phase starts for this product at this internal organization unit.

### FieldSalesEndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date field sales activity for this product ends at this internal organization unit.

### FieldSalesStartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date field sales activity for this product starts at this internal organization unit.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The internal organization unit (such as a store, warehouse, or distribution center) that this product assignment belongs to. This field is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Refers To:** InternalOrganizationUnit

### IsQualified

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the product is qualified for use or sale at this internal organization unit. The default value is false.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last accessed this record or a related record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last viewed this record.

### LaunchPhaseEndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date the launch lifecycle phase ends for this product at this internal organization unit.

### LaunchPhaseStartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date the launch lifecycle phase starts for this product at this internal organization unit.

### LifecyclePhase

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The current lifecycle phase of the product at this internal organization unit. Possible values are Active, Check, Deleted, Passive, Paused, PhaseOut, Plan, Preparation, Remainders, and Startup.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** The auto-generated name (record identifier) of this product-to-internal-organization-unit assignment.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The user or queue that owns this record. This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Refers To:** Group, User

### PlanningEndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date the planning lifecycle phase ends for this product at this internal organization unit.

### PlanningStartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date the planning lifecycle phase starts for this product at this internal organization unit.

### ProductId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The product (Product2) that this assignment applies to. This field is a relationship field.

**Relationship Name:** Product

**Refers To:** Product2

### TaxClassification

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the tax rate category applicable to the product during pricing calculations at this internal organization unit. For example, Standard or Reduced.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [ProductInternalOrgUnitChangeEvent](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/change-event.md): Change events are available for the object.
- [ProductInternalOrgUnitFeed](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/feed.md): Feed tracking is available for the object.
- [ProductInternalOrgUnitHistory](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/history.md): History is available for tracked fields of the object.
- [ProductInternalOrgUnitOwnerSharingRule](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/owner-sharing-rule.md): Sharing rules are available for the object.
- [ProductInternalOrgUnitShare](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/share.md): Sharing is available for the object.
