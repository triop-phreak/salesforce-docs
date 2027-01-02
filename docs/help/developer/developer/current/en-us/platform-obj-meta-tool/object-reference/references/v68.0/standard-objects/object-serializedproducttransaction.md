---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f0fa91bda53210d6d3204c9462c79e5d1ef5fb01dc1cc693959b7534f512894
title: SerializedProductTransaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-serializedproducttransaction.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serializedproducttransaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3f8c5200f633fc65b8e9279a9641321c2ecc43fcbcf4e427b15ec9706fe881c
products:
  - Salesforce Platform
---
# SerializedProductTransaction

Represents transactions performed on a serialized product.

## Version

Introduced in API version 50.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the serialized product record. This is auto-generated.

### RelatedRecordId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The serialized product being transferred. This field is a polymorphic relationship field.
- **Relationship name:** RelatedRecord
- **Relationship type:** polymorphic
- **Refers to:** [ProductConsumed](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productconsumed.html), [ProductTransfer](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-producttransfer.html)

### SerializedProductId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The serialized product being transferred. This field is a relationship field.
- **Relationship name:** SerializedProduct
- **Relationship type:** masterdetail
- **Refers to:** SerializedProduct

### TransactionType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 52.0
- **Description:** The action that the transaction tracks.
- **Possible values:**
  - **Adjusted** — Adjusted
  - **Consumed** — Consumed
  - **Damaged** — Damaged
  - **Found** — Found
  - **Lost** — Lost
  - **Received** — Received
  - **Repaired** — Repaired
  - **Replenished** — Replenished
  - **Sent** — Sent
  - **Withdrawn** — Withdrawn

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SerializedProductTransactionChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 64.0.

- [SerializedProductTransactionFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [SerializedProductTransactionHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

