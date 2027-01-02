---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c4093cb3c697a077f69863a1d5481d9f29781a9f0e3a45961609953be9dbe0e
title: Convert an AgentExchange Listing to Accept Payments Using Checkout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-checkout-convert-listing.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-convert-listing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d0508aae24c9cf3f6525965104fa9e3793ba0b5ff76aa25f9fe09e3ff8bdec8
products:
  - AppExchange
---

# Convert an AgentExchange Listing to Accept Payments Using Checkout

If you have a listing that doesn’t use AgentExchange Checkout, you can convert it to accept payments using Checkout. In the AgentExchange Partner Console, make your listing private, enable Checkout, then republish the listing.

**Audience:** ISV Partners Using Checkout

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To create or update AgentExchange listings:|Manage Listings|

## Steps

1.  Go to the Partner Console.

    See [Access the AgentExchange Partner Console](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-launch-partner-console.md).

2.  If your listing is publicly available, temporarily make it private.

    See [Make Your AgentExchange Listing Private](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-publish-make-listing-private.md).

3.  Enable Checkout for the listing.

    1.  Connect Stripe to your listing.

        See [Connect a Stripe Account to Your AgentExchange Listing](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-stripe-connect.md).

    2.  Set up pricing plans.

        See [Add Pricing Plans to Your AgentExchange Checkout Listing](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-add-product.md).

    3.  Optionally, enable payment by bank transfer.

        See [Activate Bank Payments for AgentExchange Checkout](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-activate-transfers.md).

4.  Submit your updated listing for approval.

    See [Submit Your AgentExchange Listing for Approval](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-listing-approvals-steps.md).

5.  After your listing is approved, edit your listing in the Partner Console.

6.  Click **Listing Status**.

7.  Publish your updated listing to AgentExchange.


**See Also**  


-   [Sell on AgentExchange with Checkout](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-sell.md)

