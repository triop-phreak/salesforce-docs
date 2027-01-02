---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31c538967e2c17f65133301e84b61f4694549bfc7652385740f3e7fd5fbca0b4
title: Release Notes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/generated-api-specs/rn_b2b_d2c_comms.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/rn_b2b_d2c_comms
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1261982c42990d73668203fffbcfba21db6fcea18406be2de96fa913ffa591e8
products:
  - B2B Commerce
---
Release Notes

# Release Notes

## Release Notes

This section covers the latest updates and changes to the Commerce APIs defined through the OpenAPI specification. For updates on other Salesforce Commerce API types, see the Salesforce Commerce Release Notes.

### Behavior Changes

#### Payment Method Data for Streamlined Place Order Flows Is Available on the Order Record

In checkout flows that use the [Place Order Action API (Streamlined Place Order)](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-streamlined-place-order.html), payment method data is associated with the [Order](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_order.htm) record to support asynchronous payment processing. Stores that use standard checkout components aren’t affected, and legacy place order flows don’t change.

**Note:** This change takes effect in the Spring ’27 release. This advance notice gives you time to prepare your integrations.

If your custom components, flows, Apex, or integrations read payment method data from [WebCart](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webcart.htm) (for example, `WebCart.PaymentMethodId`), update them to read it from the Order or [OrderPaymentSummary](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderpaymentsummary.htm) record instead. Or, after the order is placed, use the [PaymentGroup](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentgroup.htm) on the WebCart record (`WebCart.PaymentGroupId`) to get the payment details.

#### Payment Tokens Enforce Shopper-Level Authorization

During checkout, payment token authorization validates that the token is used by the shopper who created it: the same user for registered shoppers, or the same guest session for guest shoppers. Stores that use standard B2B Commerce checkout components, or that call the checkout APIs in the recommended sequence, aren’t affected.

**Note:** This change takes effect in the Spring ’27 release. This advance notice gives you time to prepare your integrations.

If you built a custom payment integration that [creates](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-ccs-payments-ref?meta=tokenizePaymentMethod) a token in one user or session context and [authorizes](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-ccs-payments-ref?meta=authorizePayment) it in another, update it so that the same shopper context performs both operations. Otherwise, payment authorization fails.

#### Get Localized Order Status Values in the Order Summary Collection API

The [Order Summary Collection API](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-commerce#tag/Commerce-B2B-Resources/operation/getOrderSummaryLookup) returns the `status` field in the field map localized to the shopper’s language, including the Pending and Failed values.

**Note:** This change takes effect in the Spring ’27 release. This advance notice gives you time to prepare your integrations.

Previously, the `status` field always returned in English, even when a shopper changed their language. If your integration parses or matches on the literal English `status` value, update it to handle localized values before the Spring ’27 release.

#### Get Consistent Amount Values from the Order Summary Lookup API for Gross Tax Stores

For stores that use the Gross tax type, the [Order Summary Lookup API](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-commerce#tag/Commerce-B2B-Resources/operation/getOrderSummaryLookup) returns the same amount values whether the response is backed by the order summary or the cart.

Review any integration or storefront logic that relies on these Order Summary Lookup API amount fields for gross tax:

*   [OrderSummary](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_ordersummary.htm): `TotalProductAmount`, `TotalAdjustedDeliveryAmount`, `TotalAmount`, `TotalProductAmountWithTax`, `TotalAdjustedProductAmount`
*   [OrderItemSummary](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemsummary.htm): `TotalPrice`, `TotalLineAmount`

**Note:** This change takes effect in the Spring ’27 release. This advance notice gives you time to prepare your integrations.

When this API returns a response with a null order ID, these amount fields reflect corrected values that match responses with a non-null order ID. Confirm your calculations work with these values before the Spring ’27 release.

### Changed Request Body Types

These request body types have changes.

#### SavedPaymentMethodInputRepresentation

This type has this new property.

*   `businessAchEnabled`—Indicates whether a buyer-initiated ACH Direct Debit (`us_bank_account`) payment method is saved as a business ACH account (true) or not (false). If true, Stripe skips micro-deposit verification when the payment method is saved.

#### PaymentIntentInputRepresentation

This type has this new property.

*   `enhancedPaymentData`—Specifies enhanced payment data with Level 2 and Level 3 fields. Supported for native and third-party payment gateways.

**See Also**

*   [_Salesforce Winter ’27 Release Notes_: Development](https://help.salesforce.com/s/articleView?id=release-notes.rn_development.htm)
*   [_Salesforce Winter ’27 Release Notes_: Commerce](https://help.salesforce.com/s/articleView?id=release-notes.rn_commerce.htm)