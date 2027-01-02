---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aebad6b683590f7b28e971c99fb43a7990853d7aa28b1c823aab88c6084c98db
title: Seller
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-seller.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-seller.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90d1ee30e3c077a3a28ad465e8248c3b3b4581f3291f624bbc63aca7f47a9d44
products:
  - Salesforce Platform
---
# Seller

Represents the seller role of an individual with respect to a particular company or organization.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActiveFromDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date when the seller’s role became active.

### ActiveToDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date when the seller’s role is no longer active.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. Name of this seller.

### PartyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. Represents the record based on the Individual object you want to associate the seller with.

This is a relationship field.
- **Relationship name:** Party
- **Relationship type:** relationship
- **Refers to:** [Individual](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-individual.html)

### SalesAmount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The total revenue amount gained from this seller.

### SellerTier

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The tier at which this seller is ranked.
- **Possible values:**
  - **Bronze** — Bronze
  - **Gold** — Gold
  - **Silver** — Silver

### SellerType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The type of sales this seller specializes in.
- **Possible values:**
  - **Distributor** — Distributor
  - **Reseller** — Reseller
  - **SalesPartner** — SalesPartner
  - **Wholesaler** — Wholesaler

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SellerHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [SellerShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

