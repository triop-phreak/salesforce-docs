---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89c4d4b847fb637547d851196f0e4f1cbcd2e7041942b2bcc7aba931239bfe00
title: SalesforceContract
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-salesforcecontract.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesforcecontract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b89beb6871ffc58c8e7948dbd8e827c612052adb0a3f7d7390ed2c6a12ee9e54
products:
  - Salesforce Platform
---
# SalesforceContract

Read-only virtual object used in the Your Account App.

## Version

Introduced in API version 57.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`

## Fields

### AutoRenewCode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Determines if contract renews automatically
- **Possible values:**
  - **No** — No
  - **Yes** — Yes

### BillingAddressCity

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Details for the billing address. Maximum size is 40 characters.

### BillingAddressCountry

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Details for the billing address of this contract. Maximum size is 80 characters.

### BillingAddressPostalCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Details for the billing address of this contract. Maximum size is 20 characters.

### BillingAddressState

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Details for the billing address of this contract. Maximum size is 80 characters.

### BillingAddressStreet

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Street address for the billing address of this contract.

### BillingCompany

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Name of the billing company.

### BillingEmail

- **Type:** email
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Email address for billing this contract.

### BillingFirstName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 59.0

### BillingFrequency

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Define billing periods.

### BillingLastName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 59.0

### BillingName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Contact name for this contract.

### BillingPhone

- **Type:** phone
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Phone number for billing this contract.

### ConfirmAutoRenewal

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 61.0

### ContractCurrency

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 59.0

### ContractId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID for this contract.

### ContractNumber

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** Number of the contract.

### CreditCardExpirationMonth

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Month the credit card expires.

### CreditCardExpirationYear

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Year the credit card expires.

### CreditCardNumber

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** 16-digit credit card number.

### CreditCardType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Credit card provider.
- **Possible values:**
  - **AmericanExpress** — AmericanExpress
  - **JCB** — JCB
  - **MasterCard** — MasterCard
  - **Visa** — Visa

### EditAutoRenewal

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 61.0

### EndDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** End date of the contract.

### ExternalId

- **Type:** id
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** External reference ID set by Salesforce.

### FirstNameOnCreditCard

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Cardholder’s first name on the credit card.

### FulfillmentProviders

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 61.0

### IsAddOnEligible

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 59.0

### LastNameOnCreditCard

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Cardholder’s last name on the credit card.

### PaymentTerm

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Payment terms definition.
- **Possible values:**
  - **Net0** — Net0 — Due upon receipt
  - **Net10** — Net10 — DD-Germany: Net 10
  - **Net30** — Net30
  - **Net30EOM** — Net30EOM — JP-Net 30 EOM
  - **Net45** — Net45
  - **Net60** — Net60
  - **Net60EOM** — Net60EOM — JP-Net 60 EOM

### PaymentType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Payment type definition.
- **Possible values:**
  - **Check** — Check
  - **CreditCard** — CreditCard
  - **DirectDebit** — DirectDebit
  - **WireTransfer** — WireTransfer

### SalesforceContractStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status of the contract
- **Possible values:**
  - **Activated** — Activated
  - **Draft** — Draft
  - **Expired** — Expired
  - **Terminated** — Terminated
  - **inApproval** — inApproval

### SelfServiceRenewalStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 61.0

### ShippingAddressCity

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Details of the shipping address. City maximum size is 40 characters.

### ShippingAddressCountry

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Details of the shipping address. Country maximum size is 80 characters.

### ShippingAddressPostalCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Details of the shipping address. Postal code maximum size is 20 characters.

### ShippingAddressState

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Details of the shipping address. State maximum size is 80 characters.

### ShippingAddressStreet

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The street address of the shipping address. Maximum of 255 characters.

### StartDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Start date of the contract.

### StopAutoRenewal

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 61.0

### SubscriptionDaysLeft

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Days remaining for this subscription.

### ViewRenewalProducts

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 61.0

## Usage

Used by Your Account to manage contracts related to your organization’s Salesforce subscription. Read-only.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SalesforceContractFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- **[SalesforceInvoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesforceinvoice.md)**
- **[SalesforcePayment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesforcepayment.md)**

- **[SalesforceQuote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesforcequote.md)**

