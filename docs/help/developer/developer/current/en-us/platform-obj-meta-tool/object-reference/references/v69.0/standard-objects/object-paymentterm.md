---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b05ac8cbea4cf5c0269d16404ae0c33b82ff83aff15354c0d6c0dc6071eda45e
title: PaymentTerm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-paymentterm.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentterm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31f16cc9000fbc3b39e3b8ef36ac425a7d209dcefe352bc1afc36aa0a91dbe66
products:
  - Salesforce Platform
---
# PaymentTerm

Defines your company's method and expectations for receiving payment.

Timely payment helps your company maintain cash flow. Payment terms are used to determine the payment due date on invoices. Use with the PaymentTermItem object.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available with Subscription Management and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentterm.md).

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** User-defined field that describes the payment term. For example, use `Net 30` to describe a payment term where the payment is due within 30 days of the billing date.

### IsDefault

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this payment term is the default term for your org. A default payment term must be defined in your org.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the payment term. For example, `Net 30` or `Cash on delivery (COD)`.

This name appears on the invoice.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates whether the payment term is available for use on invoices.

The default value is `Draft`.
- **Possible values:**
  - **Active** — Active — The payment term is available for use and can be applied to an order. Only active payment terms can be applied to transactions or orders.
  - **Draft** — Draft (default) — The payment term exists but isn't activated yet.
  - **Inactive** — Inactive — The payment term exists but can't be applied to new transactions or orders.
- **Default value:** Draft

## Usage

A payment term is applied to an order or transaction, and is passed on to the billing schedule that’s used to generate the invoice. The due date on the invoice is derived from the payment.

For example, a Net 30 payment term means that the customer has 30 days to pay from the invoice date. Suppose that an invoice with a Net 30 payment term is generated on January 1. The invoice date is January 1, and the due date is January 31 (1 + 30 days = 31).

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PaymentTermHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

