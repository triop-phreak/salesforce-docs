---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca208cc64686ac014913e4e0bfb7607db5000cf535913b5c9b2b6b46f450b8b9
title: CertificateOfDisposal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-certificateofdisposal.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-certificateofdisposal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1abd2b28e74ed0b18ed87fe87f757a52ff03d32ccc0a3288e0a18840268b0bea
products:
  - Salesforce Platform
---

# CertificateOfDisposal

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CertificateName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DisposalAddress

- **Type:** address
- **Properties:** Filter, Nillable

### DisposalCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DisposalCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DisposalCountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DisposalGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### DisposalLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### DisposalLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### DisposalMethod

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### DisposalPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DisposalState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DisposalStateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DisposalStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DisposalType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### FileReviewStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### IsFinalCertificate

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### IssuedDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Certificate of Disposal.

### VerificationDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### VerifiedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** VerifiedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CertificateOfDisposalHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [CertificateOfDisposalFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

