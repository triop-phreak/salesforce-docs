---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e04fd365e4adf962fc40625df3730e2d942e86d5517965ed7b32a910b8c839b
title: SfdcPartnerPayout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-sfdcpartnerpayout.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnerpayout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0927c80cb2673424869f18a879ed541450052108f0a34f98ff33f3177c373b65
products:
  - Salesforce Platform
---
# SfdcPartnerPayout

Represents an invoice payout from Stripe to a partner in a Partner Business Org (PBO).

## Version

Introduced in API version 66.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`

## Fields

### Amount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The net amount of all invoices, subtracting the partner net revenue (PNR) and taxes, in a 30 day period. Value is shown in cents and must be converted to dollars.

### ArrivalDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The date that a partner can expect a payout to arrive in their designated bank account. The value factors in delays for weekends and bank holidays.

### BankAccountNumber

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The last four digits of the bank account number where the payout is sent.

### CurrencyIsoCode

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** The ISO code of the currency for the payout.

### DestinationBankName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Name of the destination bank for the payout.

### ExternalId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The external ID for the payout record from Stripe.

### Id

- **Type:** string
- **Properties:** Defaulted on create, Filter, Group, idLookup, Sort
- **Description:** System field. The unique identifier for the record.

### PayoutType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of the payout.

### ReferenceToken

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The payout reference token from Stripe that appears on bank statements for reconciliation.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status of the payout.
- **Possible values:**
  - **Pending**
  - **In_Transit**
  - **Failed**

