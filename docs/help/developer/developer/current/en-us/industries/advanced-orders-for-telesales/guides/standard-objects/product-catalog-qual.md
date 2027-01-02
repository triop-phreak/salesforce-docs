---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 144cb5001be5a2f233af9d5760f4331309f30004f62c3f0ea32ecbd6dc506351
title: ProductCatalogQual
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/standard-objects/product-catalog-qual.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/product-catalog-qual.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 806410aef029309ec471a5ac3e9e09674d3aff9220b3b7689032fc23566432e3
products:
  - Industry Solutions
---
# ProductCatalogQual

Represents a qualification rule that determines whether a specific product catalog applies to a given internal organization unit during a defined effective date range, used to scope catalog visibility by business unit or location. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

No additional setup or permissions beyond standard object- and field-level security are required.

## Fields

### CurrencyIsoCode

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The ISO code for the currency used for amount fields on this record, in orgs with multicurrency enabled. Possible values are: AED (UAE Dirham), USD (U.S. Dollar), and every other active currency ISO code configured for the org. The default value is USD.

### EffectiveFromDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The date on which this catalog qualification becomes effective.

### EffectiveToDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The date on which this catalog qualification stops being effective.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The internal organization unit that this catalog qualification applies to. This field is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Refers To:** InternalOrganizationUnit

### IsQualified

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the associated catalog is qualified (that is, applicable) for the related internal organization unit. The default value is false.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last accessed a record related to this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last viewed this record.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** An auto-generated name that identifies this catalog qualification record.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The user or queue that owns this catalog qualification record. This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Refers To:** Group, User

### ProductCatalogId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The product catalog that this qualification rule applies to. This field is a relationship field.

**Relationship Name:** ProductCatalog

**Refers To:** ProductCatalog

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [ProductCatalogQualChangeEvent](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/change-event.md): Change events are available for the object.
- [ProductCatalogQualFeed](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/feed.md): Feed tracking is available for the object.
- [ProductCatalogQualHistory](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/history.md): History is available for tracked fields of the object.
- [ProductCatalogQualOwnerSharingRule](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/owner-sharing-rule.md): Sharing rules are available for the object.
- [ProductCatalogQualShare](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/share.md): Sharing is available for the object.
