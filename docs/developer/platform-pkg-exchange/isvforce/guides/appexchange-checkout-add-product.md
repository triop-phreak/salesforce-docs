---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2bd7c4c689577ea564cb514839fe9c16b55edc0752d7049f1a16fac4ebb60183
title: Add Pricing Plans to Your AgentExchange Checkout Listing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-checkout-add-product.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-add-product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0153b8df3233ae16145e9becbe3cb4f894b64e6dddf15d8797897324a52f670
products:
  - AppExchange
---

# Add Pricing Plans to Your AgentExchange Checkout Listing

To offer a subscription to your solution with AgentExchange Checkout, create a pricing plan in the AgentExchange Partner Console. Then sync the plan to Stripe. A pricing plan sets the solution’s cost, currency, and billing frequency.

**Audience:** ISV Partners Using Checkout

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To create or update AgentExchange listings:|Manage Listings|

Before you create pricing plans, you must already have a Stripe account, and the account must be connected to the AgentExchange Partner Console. Learn how in [Connect a Stripe Account to Your AgentExchange Listing](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-stripe-connect.md).

**important:** Although it’s possible to edit the plans on the Stripe website, make edits in the Partner Console only. Changes made on the Stripe website aren’t synced back to the Partner Console and don’t appear on your listing.

You can create multiple pricing plans for your listing. For example, you can create one plan that uses monthly billing and another plan that uses annual billing.

## Steps

1.  Go to the Partner Console.

    See [Access the AgentExchange Partner Console](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-launch-partner-console.md).

2.  Click **Listings**.

3.  Create a listing, or edit an existing one. If you’re creating a listing, complete all the required fields on the Fill in the Basics step.

4.  Click **Set Pricing**.

5.  For pricing model, select **Paid**.

6.  For payment management, select **AgentExchange Checkout**.

    ![A view of the Payment Management section during Checkout configuration](https://developer.salesforce.com/docs/media/checkout_payment_management.png)

7.  Select when to collect payment information from your customers, before or after they install your solution.

    ![A view of the Payment Information Collection section during Checkout configuration.](https://developer.salesforce.com/docs/media/checkout_payment_info_collection.png)

8.  Select a country if one isn’t previously selected.

9.  Provide any required tax information.

10. Click **Add Pricing Plan**.

11. Fill in the required details.

    ![A view of the Solution Pricing table during Checkout configuration.](https://developer.salesforce.com/docs/media/checkout_solution_pricing_table.png)

    |Pricing Plan|Details|
    |------------|-------|
    |Plan Name|Give your plan a descriptive name. We recommend including the billing frequency, such as Annual, in the name.|
    |Price|Enter the cost for this plan.|
    |Currency|Select the currency that customers can use to pay for your solution. Select US dollars (USD) so customers can pay with US bank accounts. Select euros (EUR) so customers can pay with European bank accounts.|
    |Units|Select whether to apply the price per user or per company (org-wide). AgentExchange Checkout doesn't support custom pricing units.|
    |Frequency|Select a monthly, yearly, or one-time billing frequency.|
    |Trial Length|Optionally, offer customers a trial of your solution for a specific time period, such as 30 days.|

12. Choose to show the plan names on your listing as they appear in the solution pricing table, or as Plan 1, Plan 2, and so on. If there’s only one plan, it appears on your listing as Default Plan.

13. Click **Save & Sync to Stripe**.

14. Click **Save & Sync**.

    All unsaved changes that you made to this listing are saved, and your pricing plans are synced to the connected Stripe account. Synced pricing plans are immediately available on published listings.


