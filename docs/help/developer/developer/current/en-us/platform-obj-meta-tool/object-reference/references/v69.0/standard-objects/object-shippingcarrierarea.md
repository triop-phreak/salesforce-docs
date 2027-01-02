---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4bcab94284d3c603d7320f063d57580b4602a74168742e535df89cb3f583afe4
title: ShippingCarrierArea
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-shippingcarrierarea.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingcarrierarea.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ced6b4d1d543458892b12db6c02dde590dff751ca29a3ffe4fbd769e92c5e3f4
products:
  - Salesforce Platform
---

# ShippingCarrierArea

Represents an area in a shipping carrier's transit table version, such as a postal code range, city, state, or country. Areas are the origin and destination points that carrier transit times are defined between.

## Version

Introduced in API version 69.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available when at least one of these requirements is met:

- Delivery Estimation Pilot must be enabled for the org and customer-managed carrier transit tables in Delivery Estimation must be enabled for the org.
- Commerce Delivery Service must be enabled for the org and customer-managed carrier transit tables in Delivery Estimation must be enabled for the org.

## Fields

### ExternalReference

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Reference of the area in the carrier's system. Unique per transit table version.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Shipping Carrier Area.

### ShippingCarrierVersionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The [transit table version](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingcarrierversion.md) that owns this area.
- **Relationship name:** ShippingCarrierVersion
- **Relationship type:** masterdetail
- **Refers to:** ShippingCarrierVersion

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ShippingCarrierAreaHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

