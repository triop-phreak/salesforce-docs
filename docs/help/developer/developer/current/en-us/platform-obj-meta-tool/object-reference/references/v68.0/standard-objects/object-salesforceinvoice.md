---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfefb307fd5dff03327bc963903a97947f3dfbbfb03750b6f181c2545eb65aab
title: SalesforceInvoice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-salesforceinvoice.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesforceinvoice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a14c30f213b3b0d1ea2f36ab6d569779e8137229ed11653657a093442e2f0f7
products:
  - Salesforce Platform
---
# SalesforceInvoice

Read-only virtual object used in the Your Account App. Represents information about your organization’s invoices with Salesforce.

## Version

Introduced in API version 57.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`

## Fields

### Balance

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The outstanding balance for this invoice. Equal to the invoice’s total amount with tax, ignoring payments and adjustments.

### DueDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The customer must pay the invoice by the due date. Unpaid invoices past the due date can be sent to collections.

### ExternalId

- **Type:** id
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** External reference ID set by Salesforce.

### InvoiceCurrency

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Currency associated with this invoice.

### InvoiceDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The date that the invoice was posted. Used with payment terms to determine the invoice’s `DueDate`. For example, an invoice with an `InvoiceDate` of April 1 and Net 30 payment terms would have a `DueDate` of May 1.

### InvoiceNumber

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** System-created ID for this invoice.

### IsPayableOnline

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 59.0

### SalesforceContractId

- **Type:** reference
- **Properties:** Filter, Group, Nillable
- **Description:** Salesforce Contract ID

This field is a relationship field.
- **Relationship name:** SalesforceContract
- **Relationship type:** relationship
- **Refers to:** [SalesforceContract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesforcecontract.html)

### SalesforceInvoiceStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The state of the invoice.
- **Possible values:**
  - **DueSoon** — DueSoon
  - **Paid** — Paid
  - **PastDue** — PastDue
  - **Pending** — Pending

### TotalAmount

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The sum `TotalAmount` of the invoice items.

## Usage

Used by Your Account to manage invoices for your organization’s Salesforce contract. Read-only.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SalesforceInvoiceFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- **[SalesforceContract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesforcecontract.md)**

- **[SalesforcePayment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesforcepayment.md)**

- **[SalesforceQuote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesforcequote.md)**

