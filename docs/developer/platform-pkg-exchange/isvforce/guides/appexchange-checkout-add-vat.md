---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b46514fa4024c9b668bdc58ba3fdf6bd443a67e7c82278377c050e3cedc94986
title: Collect VAT for AgentExchange Checkout Transactions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-checkout-add-vat.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-add-vat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86da18b66f971612f107303dd63419129e0bd881a3351222a9f36679ce9b52be
products:
  - AppExchange
---

# Collect VAT for AgentExchange Checkout Transactions

If your country’s tax authority requires you to collect value-added tax (VAT), you can include VAT in Checkout transactions. After you enable this option in the AgentExchange Partner Console, VAT is applied to invoices in Stripe. You’re responsible for VAT registration, maintaining required data, and distributing the taxes that you collect.

**Audience:** ISV Partners Using Checkout

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To create or update AgentExchange listings:|Manage Listings|

## Steps

1.  Log in to the [Salesforce Partner Community](https://partners.salesforce.com/).

2.  Click **Publishing** to go to the AgentExchange Partner Console.

3.  Click **Listings**.

4.  Create a listing, or edit an existing one.

5.  Click **Set Pricing** | **Price Your Solution**.

6.  For pricing model, select **Paid**.

7.  For payment management, select **AgentExchange Checkout**.

    ![A view of the Payment Management section during Checkout configuration](https://developer.salesforce.com/docs/media/checkout_payment_management.png)

8.  Select when to collect payment details from the customer, before or after they install your solution.

9.  Select a country if one isn’t already selected.

    ![A view of the Tax Requirements section during Checkout configuration](https://developer.salesforce.com/docs/media/checkout_vat_tax_requirements.png)

10. Select the option to collect VAT for AgentExchange transactions.

    **note:** VAT isn’t supported for one-time purchases.

11. Select a country and enter a VAT number for all European Union (EU) countries where you collect VAT.

12. Save your changes.


## Next Steps

If you manage Checkout data with the Checkout Management App, you can use the app to view information for VAT reporting.

