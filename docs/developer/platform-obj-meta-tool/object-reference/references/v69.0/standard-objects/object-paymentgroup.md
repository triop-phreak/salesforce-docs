---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c3c0a02eb09598d60e4e462c9c56014a18fbebebc189a2023169ae2eef44895
title: PaymentGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-paymentgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f38a2c1901bb17ee4419cd0bbf9d723d4b06a052f589938c3750d8af1a211b2d
products:
  - Salesforce Platform
---
# PaymentGroup

Top-level object that groups all payment transactions that are processed for an order or invoice. PaymentGroup is a standalone object, so it isn’t required for users to execute payment transactions (authorizations, captures, refunds, and sales).

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access Commerce Payments entities, your org must have a Salesforce Order Management license with the Payment Platform org permission activated. Commerce Payments entities are available only in Lightning Experience.

## Fields

### PaymentGroupNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** System-defined unique ID for the payment group.

### SourceObjectId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The order or invoice related to all the payment transactions in the payment group.

This is a relationship field.
- **Relationship name:** SourceObject
- **Relationship type:** relationship
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html)

