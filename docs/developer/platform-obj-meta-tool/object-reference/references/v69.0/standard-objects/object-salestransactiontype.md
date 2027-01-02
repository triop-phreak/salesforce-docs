---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ad5b07d81106f1bd544fdc1fbf189dd669f8bdaff210bb0e85ef8c9db279127
title: SalesTransactionType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-salestransactiontype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salestransactiontype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7360a1854d1b4f58d89a0bedf894c18f15a2deff10e5fc356ad36e968b099051
products:
  - Salesforce Platform
---
# SalesTransactionType

Represents the type of sales transaction, such as an initial, renewal, or amendment sale, and its related pricing configuration..

## Version

Introduced in API version 61.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available when Revenue Cloud is enabled.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the sales transaction type.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the sales transaction type.

### PricingProcedureId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The pricing procedure related to the sales transaction type.

This field is a relationship field.
- **Relationship name:** PricingProcedure
- **Relationship type:** relationship
- **Refers to:** ExpressionSetDefinition

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SalesTransactionTypeShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

