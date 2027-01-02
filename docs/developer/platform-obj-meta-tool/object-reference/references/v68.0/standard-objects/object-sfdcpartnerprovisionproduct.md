---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20c40842752886037357c2a2c00e29c321de6f77affb7587316b62953ceb04db
title: SfdcPartnerProvisionProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-sfdcpartnerprovisionproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnerprovisionproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1e80d68efa2177344a08b2969fd402d7fe9959c85804d8d9150ea00f8f3d50c
products:
  - Salesforce Platform
---
# SfdcPartnerProvisionProduct

Represents a product used to map licenses for customer provisioning in a Partner Business Org (PBO).

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AttestationTermsUrl

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### AttestationTermsUrlOfRecord

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### AttestationTimestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### AttestationUserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** AttestationUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ChargeType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 67.0

### ExternalProductDescription

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0

### LatestProductId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** LatestProduct
- **Relationship type:** relationship
- **Refers to:** [SfdcPartnerProvisionProduct](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnerprovisionproduct.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The name of the provisionable product.

### PartnerTermSetProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The partner term set product associated with this provisionable product.

This field is a relationship field.
- **Relationship name:** PartnerTermSetProduct
- **Relationship type:** relationship
- **Refers to:** [SfdcPartnerTermSetProduct](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnertermsetproduct.html)

### ProductCategory

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 67.0

### ProductType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 67.0

### ReplacedByProductId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ReplacedByProduct
- **Relationship type:** relationship
- **Refers to:** [SfdcPartnerProvisionProduct](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnerprovisionproduct.html)

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 68.0

### Unit

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 67.0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SfdcPartnerProvisionProductHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

