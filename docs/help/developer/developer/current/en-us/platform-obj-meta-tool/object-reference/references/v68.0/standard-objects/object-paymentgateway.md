---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6241e59cc157e28b3587bfe62c8b11faff6e8e0ec4006a46cda4f780272a8846
title: PaymentGateway
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-paymentgateway.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentgateway.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6081a1c46d7988b6d5ad9029730482920407aadc2cafeea75ee0e50eadabcf22
products:
  - Salesforce Platform
---

# PaymentGateway

Platform object that represents the connection to an external payment gateway.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access Salesforce Payments objects with the API, your org must have one or more of these licenses: Salesforce Payments, Salesforce Order Management, B2B Commerce, or D2C Commerce. Salesforce Payments objects are available only in Lightning Experience.

## Fields

### Comments

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Admin-provided details about a record. Maximum of 1000 characters.

### DefaultTapToPayLocation

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** Stores the locationId of the location record created at Stripe. The Field Service app uses the location to process where tap-to-pay transactions are made.

### ExternalReference

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** Identifier of an external payment gateway. This field is unique within your organization.

### GatewayMode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 58.0
- **Description:** The operational mode of the payment gateway. This field determines the payment gateway’s ability to accept payments. For production orgs, the gateway must be in Live mode.
- **Possible values:**
  - **Connected** — Connected — Payment gateway is active but it can’t accept payments. This option is only valid in production orgs.
  - **Disabled** — Disabled
  - **Test** — Test — Payment gateway is active but not able to accept payments. This option is only valid in sandbox orgs, and the account can accept only test transactions.
  - **Live** — Live — Payment gateway is active and can accept payments. This option is only valid in production orgs.

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp for when the current user last viewed this record. If this value is null, it's possible this record is only referenced (LastReferencedDate) but not viewed.

### MerchantAccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 55.0
- **Description:** ID of the merchant account used by the payment gateway. This merchant account links to a merchant account at a payment processor.

This field is a relationship field.
- **Relationship name:** MerchantAccount
- **Relationship type:** relationship
- **Refers to:** [MerchantAccount](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-merchantaccount.html)

### MerchantCredentialId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the merchant credential setup entity to reference merchant information.

This field is a relationship field.
- **Relationship name:** MerchantCredential
- **Relationship type:** relationship
- **Refers to:** [NamedCredential](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-namedcredential.html)

### PaymentGatewayName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Admin-defined name for the payment gateway.

### PaymentProcessor

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 58.0
- **Description:** Name of payment gateway provider.
- **Possible values:**
  - **Stripe** — Stripe
  - **Paypal** — Paypal
  - **Adyen** — Adyen
  - **Braintree** — Braintree
  - **Cybersource** — Cybersource

### PaymentStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 58.0
- **Description:** The payment gateway is active and can accept payments.

The default value is Disabled.
- **Possible values:**
  - **Enabled** — Enabled
  - **Disabled** — Disabled (default)
- **Default value:** Disabled

### PayoutStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 58.0
- **Description:** Money can be moved from the payment provider account to the merchant bank account linked to it.

The default value is Disabled.
- **Possible values:**
  - **Enabled** — Enabled
  - **Disabled** — Disabled (default)
- **Default value:** Disabled

### PaymentGatewayProviderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the payment gateway that handles transactions between the merchant account and the payment processor.

This field is a relationship field.
- **Relationship name:** PaymentGatewayProvider
- **Relationship type:** relationship
- **Refers to:** [PaymentGatewayProvider](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentgatewayprovider.html)

### ProviderAccount

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 58.0
- **Description:** Account ID assigned by the payment provider that identifies the linked Salesforce Payments account.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Defines whether Salesforce Payments can use this payment gateway for calls to the external payment gateway. Inactive payment gateways can’t be used.
- **Possible values:**
  - **Active** — Active — the merchant account can accept payments.
  - **Inactive** — Inactive
  - **Restricted** — Restricted — merchant account functionality is limited. This state is only applicable if `PaymentStatus`, `PayoutStatus`, or both are disabled.
  - **RestrictedSoon** — Restricted Soon — `PaymentStatus` and `PayoutStatus` are enabled, but the payment provider requires more information. If the merchant doesn't provide the information in a specific time period, then the merchant account becomes restricted.
  - **Pending** — Pending — The merchant account exists but it can’t accept payments. This option maintains backward compatibility for accounts that were created with API version 55.0 and earlier. Pending is no longer in use for API version 57.0 and higher.
  - **Enabled** — Enabled — `PaymentStatus` and `PayoutStatus` are enabled, but the payment provider can require more information later. If the merchant doesn't provide the information then the account can become restricted. The time limit that the merchant has to provide the information is longer than the RestrictedSoon state.
  - **Complete** — Complete — `PaymentStatus` and `DepositStatus` are enabled and the account provided all the required information.
  - **Rejected** — Rejected — The payment provider has rejected the merchant account with an explanation.

