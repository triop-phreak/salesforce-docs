---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea28dff95ec512615f78008580b585fd597c9690520ee15ea39965d7fff1291e
title: LocationAssortment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/standard-objects/location-assortment.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/location-assortment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05964255e20dc1fbca68fdfe41aae4ab007160e40e5d1b540db2350d6438f7e1
products:
  - Industry Solutions
---
# LocationAssortment

Represents the assignment of an Assortment (a defined set of products) to a specific Location, indicating which products that location is authorized to sell, stock, or order. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Available only in orgs with Consumer Goods Cloud or Retail Execution features enabled.

## Fields

### AssortmentId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The ID of the Assortment assigned to the location.

**Relationship Name:** Assortment

**Refers To:** Assortment

### CurrencyIsoCode

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The ISO code for the currency of this record. Possible values are: AED (UAE Dirham), USD (U.S. Dollar), and every other active currency ISO code configured for the org. The default value is USD.

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether this assortment-to-location assignment is currently active. The default value is false.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last accessed this record, a related record, or a list view.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last viewed this record.

### LocationId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the Location this assortment is assigned to.

**Relationship Name:** Location

**Refers To:** Location

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** The auto-generated name of the location assortment record.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [LocationAssortmentChangeEvent](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/change-event.md): Change events are available for the object.
- [LocationAssortmentFeed](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/feed.md): Feed tracking is available for the object.
- [LocationAssortmentHistory](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/history.md): History is available for tracked fields of the object.
- [LocationAssortmentOwnerSharingRule](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/owner-sharing-rule.md): Sharing rules are available for the object.
- [LocationAssortmentShare](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/share.md): Sharing is available for the object.
