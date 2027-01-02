---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 332dc56d47709562aca4da6b5caaaaefb520636207ab9bd1687a211455003a40
title: SalesforcePayment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-salesforcepayment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesforcepayment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 252ac8cbd36556f980d407035f10efbf80048e1be6564645674934637997fc7e
products:
  - Salesforce Platform
---
# SalesforcePayment

Read-only virtual object used in the Your Account App. Represents information about payments related to your organization’s Salesforce invoice.

## Version

Introduced in API version 61.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`

## Fields

### AppliedAmount

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Payment amount applied to your Salesforce invoice.

### AppliedDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Date the payment is applied to your Salesforce invoice.

### ExternalId

- **Type:** id
- **Properties:** Filter, Group, Nillable, Sort

### Memo

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Credit memo ID. Credit memos are issued for overpayment, rebates, and so forth.

### PaymentCurrency

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Type of currency used for the payment.

### SalesforceInvoiceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable
- **Relationship name:** SalesforceInvoice
- **Relationship type:** relationship
- **Refers to:** [SalesforceInvoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesforceinvoice.html)

### SalesforcePaymentName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Payment name.

### SalesforcePaymentType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Payment method.
- **Possible values:**
  - **Boleto** — Boleto
  - **Check** — Check
  - **Credit Card** — Credit Card
  - **Credit Memo** — Credit Memo
  - **Direct Debit** — Direct Debit
  - **Unknown** — Unknown
  - **Wire Transfer** — Wire Transfer

## Usage

Used by Your Account to manage payments for your organization’s Salesforce contract. Read-only.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as SalesforcePayment.

- **[SalesforceContract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesforcecontract.md)**
- **[SalesforceInvoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesforceinvoice.md)**
- **[SalesforceQuote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesforcequote.md)**

