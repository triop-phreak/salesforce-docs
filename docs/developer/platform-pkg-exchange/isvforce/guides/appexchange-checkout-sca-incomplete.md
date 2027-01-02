---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88c7aae56051bf508430356dd521bcf2d38df3fc8f667659f0a9955e29809f0b
title: Manage AgentExchange Checkout Subscription Payments That Require Customer Authorization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-checkout-sca-incomplete.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-sca-incomplete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b35f2343ad8d64025ad1d04ca8c9027f0df3e842ff11004b9347521105ff8c1a
products:
  - AppExchange
---

# Manage AgentExchange Checkout Subscription Payments That Require Customer Authorization

If a Checkout subscription payment fails because it requires customer authorization, determine how Stripe handles the related subscription. For example, you can configure Stripe to cancel the subscription, mark the subscription as unpaid, or take no action.

**Audience:** ISV Partners Using Checkout

1.  Log in to [Stripe](https://dashboard.stripe.com/login).

2.  From your Stripe dashboard, click **Settings**.

3.  Under Billing, click **Subscriptions and emails**.

4.  Go to Manage payments that require 3D Secure, and then configure Subscription status (1).

    **important:** Don't enable the Customer emails setting. To authorize payments, customers must log in to AgentExchange.

    ![The Manage payments that require 3D Secure component in the Stripe dashboard with a the Subscription status field highlighted](https://developer.salesforce.com/docs/media/checkout_sca_manage_payments.png)


