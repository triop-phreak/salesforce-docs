---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e8a08057f52cab5ee3930e27d75cf4d8e64fffa0aea4a88aabd62a418e7572e
title: CertDisposalOrderLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-certdisposalorderlineitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-certdisposalorderlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f29bb1aa21adca2174b352bf3b7f98cb19af8f6489b496d11d927ea0cf3f9e45
products:
  - Salesforce Platform
---
# CertDisposalOrderLineItem

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CertificateOfDisposalId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** CertificateOfDisposal
- **Relationship type:** masterdetail
- **Refers to:** [CertificateOfDisposal](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-certificateofdisposal.html)

### DisposalOrderId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** DisposalOrder
- **Relationship type:** relationship
- **Refers to:** [DisposalOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-disposalorder.html)

### DisposalOrderLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** DisposalOrderLineItem
- **Relationship type:** relationship
- **Refers to:** [DisposalOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-disposalorderlineitem.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Certificate Of Disposal Order Line Item.

