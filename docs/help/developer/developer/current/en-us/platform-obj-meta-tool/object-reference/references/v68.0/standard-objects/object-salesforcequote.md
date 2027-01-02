---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 851df1b4c8f17d6bb6da3cb4843fafb7d17097f9265bbd9cfc738e3c0f2fb03c
title: SalesforceQuote
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-salesforcequote.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesforcequote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06f5173f50d23dee215edda3fcf8fb304015690c78756d200116515dce64a437
products:
  - Salesforce Platform
---
# SalesforceQuote

Read-only virtual object used in the Your Account App. Represents information about your organization’s quotes with Salesforce.

## Version

Introduced in API version 57.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`

## Fields

### ExternalId

- **Type:** id
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** External reference ID set by Salesforce.

### QuoteNumber

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** A system-generated number that identifies the quote.

### SalesforceContractId

- **Type:** reference
- **Properties:** Filter, Group, Nillable
- **Description:** ID of the contract that’s associated with the quote.

This field is a relationship field.
- **Relationship name:** SalesforceContract
- **Relationship type:** relationship
- **Refers to:** [SalesforceContract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesforcecontract.html)

### SalesforceQuoteStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status of the quote.
- **Possible values:**
  - **Complete** — Complete
  - **Expired** — Expired
  - **NeedsApproval** — NeedsApproval
  - **NeedsSignature** — NeedsSignature
  - **Processing** — Processing

### Uuid

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0

## Usage

Used by Your Account to manage quotes related to your organization’s Salesforce contract. Read-only.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SalesforceQuoteFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- **[SalesforceContract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesforcecontract.md)**
- **[SalesforceInvoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesforceinvoice.md)**

- **[SalesforcePayment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesforcepayment.md)**

