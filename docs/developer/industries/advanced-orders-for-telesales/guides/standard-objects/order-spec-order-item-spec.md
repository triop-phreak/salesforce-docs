---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f3143add6fafd062fa79db742e81f5caad7b78100d944cb6153c1ec88bae603
title: OrderSpecOrderItemSpec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/standard-objects/order-spec-order-item-spec.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/order-spec-order-item-spec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c40c7d3da17f70a609dd610230e4f0e2544a619812e6d4e415972f8cc27fbcbd
products:
  - Industry Solutions
---
# OrderSpecOrderItemSpec

OrderSpecOrderItemSpec is a junction object that links an OrderSpec to the OrderItemSpec records that are valid for it, defining which item-level order specifications apply within a given order specification and over what date range, and which one is the default. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Available only in orgs with the Manufacturing Cloud or Automotive Cloud Advanced Orders feature enabled.

## Fields

### CurrencyIsoCode

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The ISO code for the currency of this record. Possible values are: AED (UAE Dirham), USD (U.S. Dollar), and every other active currency ISO code configured for the org. The default value is USD.

### IsDefaultOrderItemSpec

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether this OrderItemSpec is the default item specification for the parent OrderSpec. The default value is false.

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

**Description:** The auto-generated name of this junction record.

### OrderItemSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The order item specification linked to the parent order specification.

**Relationship Name:** OrderItemSpec

**Refers To:** OrderItemSpec

### OrderSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The parent order specification for this junction record. This field is a relationship field. It's the master in a master-detail relationship.

**Relationship Name:** OrderSpec

**Refers To:** OrderSpec

### ValidFrom

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date this order item specification becomes valid within the parent order specification.

### ValidTo

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date this order item specification is no longer valid within the parent order specification.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [OrderSpecOrderItemSpecChangeEvent](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/change-event.md): Change events are available for the object.
- [OrderSpecOrderItemSpecFeed](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/feed.md): Feed tracking is available for the object.
- [OrderSpecOrderItemSpecHistory](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/history.md): History is available for tracked fields of the object.
- [OrderSpecOrderItemSpecOwnerSharingRule](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/owner-sharing-rule.md): Sharing rules are available for the object.
- [OrderSpecOrderItemSpecShare](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/share.md): Sharing is available for the object.
