---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9dc3bda943bbd31b7763e459f009fa435187edc66bad76652d2d13381b8396e
title: Integrate Fraud and Payment Apps with Richer Card Transaction Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_fraud_payment_card_transaction_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_fraud_payment_card_transaction_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06474a12150bd5c7761eab164d94a88c515a7ee06bdad3961576701240c97448
description: Read reason codes, 3DS flow, AVS results, and gateway fraud decisions to see why a card payment failed and how risky it is. Receive an afterOrderFailed notification when an order fails, and give fraud hooks up to 2 seconds to respond.
products:
  - Cross Cloud
release: "264"
---
# Integrate Fraud and Payment Apps with Richer Card Transaction Details

Read reason codes, 3DS flow, AVS results, and gateway fraud decisions to see why a card payment failed and how risky it is. Receive an `afterOrderFailed` notification when an order fails, and give fraud hooks up to 2 seconds to respond.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note This release renames two post-auth fraud decision constants on `PaymentTransaction`. `POST_AUTH_FRAUD_DECISION_GUARANTEED` is now `POST_AUTH_FRAUD_DECISION_APPROVED`, and `POST_AUTH_FRAUD_DECISION_NOT_GUARANTEED` is now `POST_AUTH_FRAUD_DECISION_DECLINED`. The old constants are removed and have no alias. Update your fraud apps before you move to 27.1, or your `afterPayment` hook breaks. The release also adds `POST_AUTH_FRAUD_DECISION_REVIEW`, which flags a transaction for manual review and doesn't block order placement.

**Where:** This change applies to B2C Commerce.

**How:**

- **Read richer card details.** `SalesforceCardTransactionDetails` adds these properties:
    
    - `reasonCode`, with 20 `REASON_CODE_*` constants such as `REASON_CODE_INSUFFICIENT_FUNDS`, `REASON_CODE_SCA_REQUIRED`, and `REASON_CODE_UNKNOWN`. Successful transactions leave it unset.
    - `threeDSFlow`, with `FRICTIONLESS`, `CHALLENGE`, and `DECOUPLED`. The `threeDSResult` property also accepts `NOT_PERFORMED`.
    - Expanded `avsResult` codes, plus the `isAvsStreetMatch()`, `isAvsZipMatch()`, and `isAvsNameMatch()` helpers.
    - `gatewayFraudDecision`, with `APPROVED`, `DECLINED`, and `REVIEW`.
    - `scaExemptionRequested`, `scaExemptionApplied`, `threeDSAuthenticationValue`, and `threeDSTransactionId`.
    
    `SalesforceCardPaymentDetails` also adds `accountHolderName`, the cardholder's name.
    
    These properties return null until your payment adapter populates them. Salesforce Payments adapters for Adyen and Stripe populate them starting in 27.1. Third-party adapters populate them on their own schedule.
- **Respond to failed orders.** Register `sfcc.app.fraud.afterOrderFailed` in your fraud app, or `dw.order.afterOrderFailed` in your merchant code, to get a notification with the failed `Order`. The hook runs asynchronously after the order is marked failed. It runs on a best-effort basis, isn't retried, and its return value is ignored. The merchant hook runs after the fraud app hook.
- **Allow more time for fraud hooks.** The default timeout for the pre-auth and post-auth fraud hooks is now 2 seconds, up from 1 second.
- **Find the basket for an order.** Call `Order.getBasketId()` in the Script API to get the ID of the basket an order came from. It returns null for imported orders.

For details, see the Payment and Fraud Commerce Apps guides in the B2C Commerce developer documentation.

#### See Also

- [_B2C Commerce Developer Guide_: Payment Commerce Apps](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/payment.html)
- [_B2C Commerce Developer Guide_: Fraud Commerce Apps](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/fraud.html)