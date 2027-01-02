---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 195b528d8c61d63497d29b22debac11ae4917b55adeb2219f3097c42bbf291c6
title: ShippingCarrierMethodTransitTime
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-shippingcarriermethodtransittime.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingcarriermethodtransittime.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0655138a5f7280ac886cf57891a384b305302f5ea15385d0390f841e75e235ab
products:
  - Salesforce Platform
---

# ShippingCarrierMethodTransitTime

Represents the minimum and maximum transit time for a shipping carrier method between two shipping carrier areas, within a specific transit table version.

## Version

Introduced in API version 69.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available when at least one of these requirements is met:

- Delivery Estimation Pilot must be enabled for the org and customer-managed carrier transit tables in Delivery Estimation must be enabled for the org.
- Commerce Delivery Service must be enabled for the org and customer-managed carrier transit tables in Delivery Estimation must be enabled for the org.

## Fields

### FromShippingCarrierAreaId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The [shipping carrier area](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingcarrierarea.md) that the shipment leaves from.
- **Relationship name:** FromShippingCarrierArea
- **Relationship type:** relationship
- **Refers to:** ShippingCarrierArea

### MaxTransitTime

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Maximum time that the carrier method takes to deliver from the origin area to the destination area. The unit is set in TransitTimeUnit.

### MinTransitTime

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Minimum time that the carrier method takes to deliver from the origin area to the destination area. The unit is set in TransitTimeUnit.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Shipping Carrier Method Transit Time.

### ShippingCarrierMethodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Shipping carrier method that the transit time applies to.
- **Relationship name:** ShippingCarrierMethod
- **Relationship type:** relationship
- **Refers to:** [ShippingCarrierMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingcarriermethod.html)

### ShippingCarrierVersionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The [transit table version](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingcarrierversion.md) that owns this transit time.
- **Relationship name:** ShippingCarrierVersion
- **Relationship type:** masterdetail
- **Refers to:** ShippingCarrierVersion

### ToShippingCarrierAreaId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The [shipping carrier area](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingcarrierarea.md) that the shipment is delivered to.
- **Relationship name:** ToShippingCarrierArea
- **Relationship type:** relationship
- **Refers to:** ShippingCarrierArea

### TransitTimeUnit

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Unit of the minimum and maximum transit times.
- **Possible values:**
  - **Days** — Days
  - **Hours** — Hours
  - **Weeks** — Weeks

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ShippingCarrierMethodTransitTimeHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

