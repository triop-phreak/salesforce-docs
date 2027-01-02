---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 739e886093b4985061cea21c402729a761237397dd22e7a4be0f086a3caa48bc
title: QuoteItemTaxItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-quoteitemtaxitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quoteitemtaxitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d912ccd2d76465e9db6b505db315d3167bc75146d14eda19cd01a77f93eb160
products:
  - Salesforce Platform
---
# QuoteItemTaxItem

The tax that is applied to a quote line item.

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if Subscription Management is enabled in your org. This object is also available in Enterprise, Unlimited, and Developer Editions of Revenue Cloud.

## Fields

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Sort, Update
- **Description:** The tax amount for the quote line item.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** User-defined description of the tax. For example, state sales tax or value-added tax (VAT).

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the tax.

### QuoteLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the related quote line item.

This is a relationship field.
- **Relationship name:** QuoteLineItem
- **Relationship type:** masterdetail
- **Refers to:** [QuoteLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotelineitem.html)

### Rate

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** If the tax is a percentage tax, then this field contains the percent value. If the tax is a fixed amount, then this field is null.

### TaxEffectiveDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The date used to calculate the tax rate.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Whether the tax is estimated or calculated by the tax provider.
- **Possible values:**
  - **Actual** — Actual
  - **Estimated** — Estimated

