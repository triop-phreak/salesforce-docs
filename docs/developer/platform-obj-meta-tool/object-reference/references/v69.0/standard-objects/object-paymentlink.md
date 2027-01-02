---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ca64448c9e4d8d02daa8c04492f717f126a78721c5afd36f0a1a0240dc6d355
title: PaymentLink
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-paymentlink.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentlink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c767b2ad3759898c3fa8f307c8ea4d7d7265b9f18febce0e50f3e3ba179db97
products:
  - Salesforce Platform
---
# PaymentLink

A link that a merchant can share with customers to collect payments for products and services. The payment link, which you can embed into a Salesforce app or send directly to a customer, directs the customer to a Pay Now payment page. The page can show a total amount owed or an itemized list or products, shipping and tax charges, and a total amount owed. The customer enters their contact and payment details, and submits their payment. The amounts are shown in the store's currency.

## Version

Introduced in API version 58.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access Salesforce Payments objects, you must have a Salesforce Payments license with the Payments permission enabled for your org. Salesforce Payments entities are available only in Lightning Experience.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Payer account.

This field is a relationship field.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Amount the payer owes.

### CartId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Description:** The ID of the cart record.
- **Relationship name:** Cart
- **Relationship type:** relationship
- **Refers to:** [WebCart](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcart.html)

### CollectionPlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Description:** The collection plan associated with the payment link.

This field is a relationship field. with Financial Services and Automotive Cloud.
- **Relationship name:** CollectionPlan
- **Relationship type:** relationship
- **Refers to:** CollectionPlan

### CustomMetadata

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 68.0
- **Description:** The metadata that merchants specify when creating a payment link. This metadata is sent to payment gateways so merchants can use this data to reconcile transactions against their own invoices or internal IDs.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Text on the Pay Now payment page that’s visible to your customers. This text can communicate any information you want.

### ExpiryTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 59.0

### IsBusinessAccountPayment

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 67.0
- **Description:** Indicates if the payment link is for a business account (`true`) or not (`false`). The default value is `false`.
- **Default value:** false

### OpportunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Relationship name:** Opportunity
- **Relationship type:** relationship
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### PaymentInitiationSource

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Description:** The origin of the payment, based on the information in the Payment Link record.

### PaymentLinkNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Auto-generated number that identifies the payment link.

### PaymentMethodSetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Reference to the PaymentMethodSet object, which determines what payment methods are shown to the payer.

This field is a relationship field.
- **Relationship name:** PaymentMethodSet
- **Relationship type:** relationship
- **Refers to:** [MerchAccPaymentMethodSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-merchaccpaymentmethodset.html)

### PaymentScheduleItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Description:** The payment schedule item associated with the payment link.

This field is a relationship field. with Financial Services and Automotive Cloud.
- **Relationship name:** PaymentScheduleItem
- **Relationship type:** relationship
- **Refers to:** [PaymentScheduleItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentscheduleitem.html)

### PaymentUrl

- **Type:** url
- **Properties:** Filter, Group, Sort
- **Description:** Unique URL of the Pay Now page. This URL IS auto-generated, and not editable.

### QrCodeImageId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** Reference to the QR code image included in the payment link record.

This field is a relationship field.
- **Relationship name:** QrCodeImage
- **Relationship type:** relationship
- **Refers to:** [ContentVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentversion.html)

### ServiceAppointmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Relationship name:** ServiceAppointment
- **Relationship type:** relationship
- **Refers to:** [ServiceAppointment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html)

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates whether the payment link is active and can be used.

The default value is `Active`.
- **Possible values:**
  - **Active** — Active (default)
  - **Disabled** — Disabled
- **Default value:** Active

### TaxAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Description:** Amount of the tax for the purchase. This amount is shown on the Pay Now page.

### Title

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Title of the Pay Now page, indicating what is being paid.

### Type

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 59.0
- **Description:** Indicates the type of payment link created, which the merchant can share with the customer to receive payment. The payment link also determines which Pay Now page is generated and what’s included on that page.

The default value is `PredefinedAmount`.
- **Possible values:**
  - **CheckoutWithOrder** — CheckoutWithOrder — includes the amount owed based on the products you select, lists the products purchased, and calculates tax using the billing address and selected shipping options. After a customer makes a payment, this link type creates an order record.
  - **PredefinedAmount** — PredefinedAmount (default) — shows only an amount due for products purchased. The merchant enters the amount due when creating the payment link.
  - **WithProducts** — WithProducts — Deprecated. New payment links can't be created with this link type.
- **Default value:** PredefinedAmount

### UsageType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 59.0
- **Description:** Determines whether the payment link is used one time or multiple times before the configured expiration date and time.

The default value is `MultiUse`.
- **Possible values:**
  - **MultiUse** — MultiUse (default)
  - **SingleUse** — SingleUse
- **Default value:** MultiUse

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PaymentLinkOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [PaymentLinkShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

