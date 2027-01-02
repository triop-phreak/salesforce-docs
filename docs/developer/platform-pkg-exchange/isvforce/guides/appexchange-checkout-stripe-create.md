---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ab91dd78c5961ab1a6451c412d1256892616dae36f178f46417244453f32843
title: Create a Stripe Account for AgentExchange Checkout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-checkout-stripe-create.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-stripe-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dba5876b794511c98d1a08c327496c301b9c4bcb77f7d5b373ac7a1973fe9b8e
products:
  - AppExchange
---

# Create a Stripe Account for AgentExchange Checkout

To use Checkout with your AgentExchange listings, you must create an account with our payment partner, Stripe.

**Audience:** ISV Partners Using Checkout

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To create or update AgentExchange listings:|Manage Listings|

Before you create your Stripe account, have this information available.

-   A short description of your business, such as the products that you sell
-   Basic information about your business, such as its physical address
-   Login information for an external identity provider, such as Google, Facebook, or LinkedIn
-   Account and routing numbers for the bank account where you want to receive payments

**note:** For partners based in the United States, you must submit a W-9 form to Salesforce before you can use Checkout. For more information, see [Submitting Your W-9 Form to Salesforce for AgentExchange Checkout Compliance](https://help.salesforce.com/s/articleView?language=en_US&id=005232836&type=1).

After you gather this information, you’re ready to go.

## Steps

1.  Log in to the [Salesforce Partner Community](https://partners.salesforce.com/).

2.  Click **Publishing** to go to the AgentExchange Partner Console.

3.  Click **Listings**.

4.  Create a listing or edit an existing one.

5.  Click **Set Pricing** | **Price Your Solution**.

6.  For pricing model, select **Paid**.

7.  For payment method, select **AgentExchange Checkout**.

8.  Select when to collect payment details from the customer, before or after they install your solution.

9.  Click **Connect to Stripe**. If you don’t see this option, it’s likely that your Stripe account is already connected, and you can skip to the last step.

    The Stripe website opens in a new browser tab.

10. To create your Stripe account, follow the prompts on the Stripe website.

    When you complete this step, the Stripe tab closes and you’re returned to the Partner Console.

11. Verify that you were successful. If you see “Connected to Stripe as” in the Solution Pricing section, you’re all set. You have a Stripe account and it’s connected to the listing.

    ![A view of the solution pricing table showing the user is connected to Stripe](https://developer.salesforce.com/docs/media/checkout_connected_to_stripe_as.png)


## Next Steps

After you create the account, you can manage it on the [Stripe website](https://stripe.com/).

