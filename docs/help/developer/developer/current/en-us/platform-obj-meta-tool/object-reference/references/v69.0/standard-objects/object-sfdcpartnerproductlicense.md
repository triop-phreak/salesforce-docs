---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6362e2d4b3c621cfa30737b51dffaee1a4da54011f4b06bf8a69b46bc4efdc3e
title: SfdcPartnerProductLicense
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-sfdcpartnerproductlicense.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnerproductlicense.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f38b5847fb3c3d25fba9f4ceb2ff4765c95cff0a70f3dca3a6695bd483d0871
products:
  - Salesforce Platform
---
# SfdcPartnerProductLicense

Represents the mapping between a provisionable product and a package license or permission set licenses (PSL) in a Partner Business Org (PBO).

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### LicenseId

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the license (package or PSL) being mapped to this product.

This field is a polymorphic relationship field.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Auto-generated name of the license, with the format: PPL-{00000000}.

### PartnerProvisionProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The associated provisionable product.

This field is a relationship field.
- **Relationship name:** PartnerProvisionProduct
- **Relationship type:** relationship
- **Refers to:** [SfdcPartnerProvisionProduct](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnerprovisionproduct.html)

### Quantity

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The quantity of mapped licenses.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SfdcPartnerProductLicenseHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

