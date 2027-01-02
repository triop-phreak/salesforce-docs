---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4120aa52eb39478d4d38ea69a699fd78ee7eb3b5bddffc9ae4a575d3b2b10158
title: MerchAccPaymentMethodType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-merchaccpaymentmethodtype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-merchaccpaymentmethodtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1460f8ad29c513cb5c44a001550ff27e05784124a3b4338f4014d9a40029c344
products:
  - Salesforce Platform
---
# MerchAccPaymentMethodType

Refers to a payment method that is in a payment method set, which is defined by the `MerchAccPaymentMethodSet` object.

## Version

Introduced in API version 58.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access Salesforce Payments objects, you must have a Salesforce Payments license with the Payments permission enabled for your org. Salesforce Payments entities are available only in Lightning Experience.

## Fields

### PaymentInstrumentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of instrument the payer can pay with.
- **Possible values:**
  - **us_bank_account - ACH_Debit** — us_bank_account - ACH_Debit — ACH_Debit`
  - **affirm - Affirm** — affirm - Affirm — Affirm`
  - **afterpay - Afterpay** — afterpay - Afterpay — Afterpay`
  - **afterpay_clearpay - Afterpay/Clearpay** — afterpay_clearpay - Afterpay/Clearpay — Afterpay/Clearpay`
  - **amazon_pay - Amazon Pay** — amazon_pay - Amazon Pay — Amazon Pay`
  - **applepay - Apple Pay** — applepay - Apple Pay — Apple Pay`
  - **au_becs_debit - BECS_Debit** — au_becs_debit - BECS_Debit — BECS_Debit`
  - **bacs_debit - BACS_Debit** — bacs_debit - BACS_Debit — BACS_Debit`
  - **bancontact - Bancontact** — bancontact - Bancontact — Bancontact`
  - **card - Credit Cards** — card - Credit Cards — Credit Cards`
  - **cashapp - Cash App** — cashapp - Cash App — Cash App`
  - **clearpay - Clearpay** — clearpay - Clearpay — Clearpay`
  - **eps - EPS** — eps - EPS — EPS`
  - **googlepay - Google Pay** — googlepay - Google Pay — Google Pay`
  - **ideal - iDEAL** — ideal - iDEAL — iDEAL`
  - **klarna - Klarna** — klarna - Klarna — Klarna`
  - **link - Link** — link - Link — Link`
  - **paypal - PayPal** — paypal - PayPal — PayPal`
  - **sepa_debit - SEPA Debit** — sepa_debit - SEPA Debit — SEPA Debit`
  - **venmo - Venmo** — venmo - Venmo — Venmo`
  - **wechat_pay - WeChat Pay** — wechat_pay - WeChat Pay — WeChat Pay`

### PaymentMethodSetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the MerchAccPaymentMethodSet.

This field is a relationship field.
- **Relationship name:** PaymentMethodSet
- **Relationship type:** masterdetail
- **Refers to:** [MerchAccPaymentMethodSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-merchaccpaymentmethodset.html)

### PaymentMethodSetTypeNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Auto-assigned ID for the MerchAccPaymentMethodSet.

### SortOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Sort order for the MechAccPaymentMethodType within the MerchAccPaymentMethodSetExperience.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [MerchAccPaymentMethodTypeHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

