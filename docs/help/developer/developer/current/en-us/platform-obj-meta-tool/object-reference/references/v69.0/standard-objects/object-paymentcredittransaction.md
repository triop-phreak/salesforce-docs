---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91989b93fb898a60112ef6f122d64628fbe3beb8ac55dcf86199bb5b3d02b8d2
title: PaymentCreditTransaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-paymentcredittransaction.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentcredittransaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc44a773d681a2bbe50f9820b5e0d2092b5461d5101bda293984631c663f8d30
products:
  - Salesforce Platform
---
# PaymentCreditTransaction

A payment credit transaction.

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is only available in Salesforce Order Management orgs or if the B2B Commerce or D2C Commerce license is enabled. Users require the PaymentCredit and PaymentPlatform permission sets.

## Fields

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Sort
- **Description:** Amount of the payment credit transaction.

This is a required field.

### AssociatedAccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the customer account.

This field is a relationship field.
- **Relationship name:** AssociatedAccount
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ClientContext

- **Type:** textarea
- **Properties:** Nillable
- **Description:** Additional information about the payment credit transaction.

### ExternalReference

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Reference ID used to track the payment credit transaction.

### PaymentCreditId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the payment credit.

This field is a relationship field.

This is a required field.
- **Relationship name:** PaymentCredit
- **Relationship type:** masterdetail
- **Refers to:** [PaymentCredit](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentcredit.html)

### PaymentCreditTransactionNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Number of the payment credit transaction. This field is automatically generated.

Example: `PCT-{000000000`}.

### ProcessingMode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Credit transaction processing mode.

This is a required field.
- **Possible values:**
  - **External** — External
  - **Salesforce** — Salesforce

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** A static enum showing the status of the credit transaction.
- **Possible values:**
  - **Canceled** — Canceled
  - **Draft** — Draft
  - **Failed** — Failed
  - **Pending** — Pending
  - **Processed** — Processed

### TransactionMessage

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Message describing the transaction.

