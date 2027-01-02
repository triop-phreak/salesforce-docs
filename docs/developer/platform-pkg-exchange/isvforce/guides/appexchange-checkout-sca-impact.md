---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d48b0c3329a653bb2feade7d6d7180c84973565eb310a8916867a2b847a7f39d
title: How Strong Customer Authentication Affects AgentExchange Checkout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-checkout-sca-impact.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-sca-impact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae5c70b1707b61a9d14c02c9b2efdcdf11efb7d88966741fbd7d985f21ec90f8
products:
  - AppExchange
---

# How Strong Customer Authentication Affects AgentExchange Checkout

Strong customer authentication (SCA) is automatically integrated into the Checkout payment experience for European customers. Learn how SCA affects the initial purchase and recurring payments.

**Audience:** ISV Partners Using Checkout

## Initial Purchase

The initial purchase is your customer’s first Checkout transaction. In the initial purchase, the customer uses the Checkout wizard to select a payment plan and method, provide billing and contact information, and confirm the payment. In regions that require SCA, the Checkout wizard adds an identity verification step.

After the customer clicks **Purchase**, Checkout prompts them to verify their identity. For example, they can be asked to enter a verification code that’s sent to the mobile device associated with their payment method. This verification step uses the 3D Secure 2 protocol and is managed by Checkout's payment partner, Stripe. After the customer verifies their identity, Stripe processes the payment.

![The confirmation step of the Checkout wizard with an orange circle around the Purchase button](https://developer.salesforce.com/docs/media/checkout_sca_initial_purchase_usst.png)

## Recurring Payments

Customers can also make recurring payments, either monthly or annually. In regions that require SCA, the first payment is the initial purchase, and the customer can be asked to verify their identity to complete the transaction. Checkout attempts to process subsequent payments with the billing details provided in the initial purchase, per the terms and conditions of the subscription. In regions that require SCA, the customer’s bank or credit card issuer reviews the payment attempt and determines whether to request customer authorization.

If customer authorization is required, Stripe marks the payment as failed. The next time the customer logs in to AgentExchange, Checkout prompts the customer to authorize the payment (1). The customer clicks **Authorize** (2), then verifies their identity using the same process as the initial purchase. After the customer verifies their identity, Stripe processes the payment.

![The payment authorization prompt with an orange circle around the Authorize button](https://developer.salesforce.com/docs/media/checkout_sca_authorize_usst.png)

