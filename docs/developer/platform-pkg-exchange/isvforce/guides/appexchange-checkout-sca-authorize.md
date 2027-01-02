---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 764c0016995ce4a9f646a38c2e605815c9f290253e850725dece9812cc9a22d0
title: Authorize an AgentExchange Checkout Subscription Payment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-checkout-sca-authorize.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-sca-authorize.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d00cce3e6a4dd036e6816c7e070946c034adafca75d095544da48b5e3aaec4db
products:
  - AppExchange
---

# Authorize an AgentExchange Checkout Subscription Payment

In regions that require strong customer authentication (SCA), a customer’s bank or credit card issuer may require the customer to authorize Checkout subscription payments periodically. To see payments that require customer authorization, check your Stripe dashboard. If authorization is required, we prompt the customer when they log in to AgentExchange. However, you can also provide customers with self-service instructions for authorizing a payment.

**Audience:** ISV Partners Using Checkout

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To manage AgentExchange subscriptions:|Manage Billing|

## Steps

1.  Log in to [AgentExchange](https://appexchange.salesforce.com/).

2.  From the user profile menu, click **My Installs & Subscriptions**.

3.  Find the subscription that requires authorization.

4.  Click **Authorize Payment** (1).

    ![The My Installs and Subscriptions page on AgentExchange with a subscription that requires payment authorization](https://developer.salesforce.com/docs/media/checkout_sca_my_installs_authorize.png)

5.  Review the subscription details, and then click **Authorize**.


**See Also**  


-   [View AgentExchange Checkout Subscription Payments That Require Customer Authorization](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-sca-status.md)

