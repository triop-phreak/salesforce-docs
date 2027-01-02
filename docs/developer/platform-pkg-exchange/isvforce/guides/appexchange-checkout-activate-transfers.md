---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 656093235ff142d8f1dcc9cdc1318009f3c48490d370fe4fbb55d7b29344901c
title: Activate Bank Payments for AgentExchange Checkout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-checkout-activate-transfers.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-activate-transfers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 781e2704f2cfd5891373110eb5e522d306a24f310ae0d26b8b0b66818339c0e9
products:
  - AppExchange
---

# Activate Bank Payments for AgentExchange Checkout

To let customers pay for your solution with a bank transfer, request this payment method in Stripe. After Stripe reviews and approves your request, you’re eligible to receive bank payments. Depending on your location, you can accept payments through credit cards or the Automated Clearing House (ACH) network.

**Audience:** ISV Partners Using Checkout

**important:** Starting January 31, 2025, the Single Euro Payment Area (SEPA) payment method has been disabled for companies based in the European Union. Existing SEPA transactions remain active. For new transactions, you can accept only the credit card method. For more information, see [Salesforce Help](https://help.salesforce.com/s/issue?id=a028c000010EhrLAAS&title=sepa-bank-transfers-arent-available-in-appexchange-checkout).

**note:** Your business address in Stripe determines the type of bank transfers that you can accept. To accept ACH payments, your company must be based in the United States. If your company is based in the European Union, you can receive the payment through the credit card method.

1.  Go to the [Stripe](https://stripe.com/) website.

2.  Log in to your Stripe account.

3.  Click **Settings**.

4.  Under Payments and Payouts, click **Payment methods**.

5.  Request Cards (1) or ACH Credit Transfer (2) for your account.

    ![A view of the Payment Settings page in the Stripe dashboard with callouts around ACH and SEPA payment methods.](https://developer.salesforce.com/docs/media/stripe_activate_bank.png)

    Your activation request is sent to Stripe for processing. You receive an email when your request is approved.

6.  If you requested ACH Credit Transfer, verify that the activation succeeded.

    1.  Go to the [Stripe](https://stripe.com/) website again.

    2.  Log in to your Stripe account.

    3.  Go to Stripe’s [ACH Guide](https://stripe.com/docs/ach).

    4.  Click **Enable ACH**. If you don’t see an option to enable ACH, ACH Credit Transfer is already active for your account.


**See Also**  


-   [Payment Methods in AgentExchange Checkout](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-payment-methods.md)

