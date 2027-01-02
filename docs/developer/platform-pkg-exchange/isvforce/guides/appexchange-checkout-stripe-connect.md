---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93e34c1d62ad21c0d840cfc28eeef92cfc7dc76ec4a0834d5de2b5938998e2ed
title: Connect a Stripe Account to Your AgentExchange Listing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-checkout-stripe-connect.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-stripe-connect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd6ad1b8e9fd8e1c6d8c50b4dfb86ecea2ffe3a247360c5f545c8bdfa7d111f2
products:
  - AppExchange
---

# Connect a Stripe Account to Your AgentExchange Listing

To use Checkout with your AgentExchange listing, connect your Stripe account to the listing in the AgentExchange Partner Console.

**Audience:** ISV Partners Using Checkout

## Before You Begin

If you don’t have a Stripe account, create one using the instructions in [Create a Stripe Account for AgentExchange Checkout](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-stripe-create.md).

|User Permissions Needed| |
|-----------------------|--|
|To create or update AgentExchange listings:|Manage Listings|

## Steps

1.  Go to the Partner Console.

    See [Access the AgentExchange Partner Console](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-launch-partner-console.md).

2.  Click **Listings**.

3.  Create a listing or edit an existing one.

4.  Click **Set Pricing** | **Price Your Solution**.

5.  For the pricing model, select **Paid**.

6.  For the payment method, select **AgentExchange Checkout**.

7.  Select when to collect payment details from the customer, before or after they install your solution.

8.  Click **Connect to Stripe**. If you don’t see this option, it’s likely that your Stripe account is already connected, and you can skip to the last step.

    ![A view of the solution pricing table showing the option to connect to Stripe](https://developer.salesforce.com/docs/media/checkout_connect_to_stripe.png)

    The Stripe website opens in a new browser tab.

9.  To connect your Stripe account to your listing, follow the prompts on the Stripe website to log in to your account. If you don’t have a Stripe account, follow the prompts to create one.

    When you complete this step, the Stripe tab closes and you’re returned to the Partner Console.

10. Verify that your listing is connected to Stripe. If you see “Connected to Stripe as” in the Solution Pricing section, you’re all set.

    ![A view of the solution pricing table showing the user is connected to Stripe](https://developer.salesforce.com/docs/media/checkout_connected_to_stripe_as.png)


## Next Steps

After you connect your Stripe account, you can add pricing plans to your listing.

**See Also**  


-   [Add Pricing Plans to Your AgentExchange Checkout Listing](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-add-product.md)

