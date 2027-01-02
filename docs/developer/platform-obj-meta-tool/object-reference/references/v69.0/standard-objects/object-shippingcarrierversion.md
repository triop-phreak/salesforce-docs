---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20cf89f0ea820559222e9ddbcb2c00aac479da533685303ab45560cd3e37d11c
title: ShippingCarrierVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-shippingcarrierversion.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingcarrierversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8074398eb7f2fa10ba7c3d5acbb6a7ee12f782f68aca97920fa75758c62b823
products:
  - Salesforce Platform
---

# ShippingCarrierVersion

Represents a version of a shipping carrier's transit table. Each version has a version number, a status, a published date, and a description.

## Version

Introduced in API version 69.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available when at least one of these requirements is met:

- Delivery Estimation Pilot must be enabled for the org and customer-managed carrier transit tables in Delivery Estimation must be enabled for the org.
- Commerce Delivery Service must be enabled for the org and customer-managed carrier transit tables in Delivery Estimation must be enabled for the org.

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the transit table version.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Shipping Carrier Version.

### PublishedDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Date when the transit table version was published.

### ShippingCarrierId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Master-detail reference to the shipping carrier that owns this transit table version.
- **Relationship name:** ShippingCarrier
- **Relationship type:** masterdetail
- **Refers to:** [ShippingCarrier](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingcarrier.html)

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Lifecycle status of the transit table version: Draft, Ready, Published, or Archived.

### VersionNumber

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Version number of the transit table. Unique per shipping carrier.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ShippingCarrierVersionHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

