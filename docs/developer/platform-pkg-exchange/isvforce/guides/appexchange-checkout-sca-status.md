---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27c4653137c367d543371e42d69e380c0a967738038aee6096973dd5139e543e
title: View AgentExchange Checkout Subscription Payments That Require Customer Authorization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-checkout-sca-status.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-sca-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4833ef9ab735fae8b8b7e40b2014eb1f2f9f2ee624665c37e55670928e4a243c
products:
  - AppExchange
---

# View AgentExchange Checkout Subscription Payments That Require Customer Authorization

If a Checkout subscription payment can’t be processed because it requires customer authorization, Stripe marks the payment as failed. View these payments in the Stripe dashboard to see transaction details, including customer contact information. You can use this information to follow up with the customer and provide instructions for authorizing the payment on AgentExchange.

**Audience:** ISV Partners Using Checkout

1.  Log in to [Stripe](https://dashboard.stripe.com/login).

2.  From your Stripe dashboard, click **Payments**.

3.  Configure the payment filters as follows.

    |Filter|Value|
    |------|-----|
    |Status|Incomplete|

4.  Click **Done**.

5.  Click a payment to view details about the transaction.


