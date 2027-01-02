---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4eb6cf1a47284ec208c6019085183a2803b05acfe566716c595fbfd3fdc3be74
title: CertDisposalOrderLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-certdisposalorderlineitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-certdisposalorderlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 966e65d6d12df274f9976467135f4eb1bf6bfce02d16a8526c0d5dbc0f6f54fc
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

