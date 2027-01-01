---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9df2f7d6a9f173e380d1f4f19dbe3d305fa2af359290fe51470bc4bd17879abb
title: Set Up Pay Now for Orgs with Payments and Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/pay_now_easy_setup_comm_plus_sfp.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.pay_now_easy_setup_comm_plus_sfp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa871f4c1a7c2063b700b572698af3b287451728426bd45e4784fe68206996c5
description: For orgs with B2B and D2C Commerce plus Payments, use the Commerce Setup Assistant to set up Pay Now. The assistant automates Commerce setup, enables Salesforce Payments, which is a prerequisite to use Pay Now, and creates a Pay Now store.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Set Up Pay Now for Orgs with Payments and Commerce

For orgs with B2B and D2C Commerce plus Payments, use the Commerce Setup Assistant to set up Pay Now. The assistant automates Commerce setup, enables Salesforce Payments, which is a prerequisite to use Pay Now, and creates a Pay Now store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. At the top of the page, click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/comm_setup_icon_no_border.png) and select **Setup**.
2. In the Quick Find Box, find, and select **Commerce Setup Assistant**.
3. Under Salesforce Commerce Setup, click **Get Started**.
    
    The assistant sets up Commerce and Payments.
4. Under Start Selling Online, click **Get Started.**
5. Select Pay Now as the way you want to sell, and then click **Next**.
6. Enter the required ship-to country, language, and currency, and then **Next**.
7. Enter a store name.
    
    Don’t include an apostrophe.
8. Enter a string in the **URL Path**. Only alphanumeric characters are allowed. Don’t enter a full URL path, and don’t use hyphens, slashes, or spaces.
    
    The URL is this string added to your Salesforce domain name. For example, if the domain is MyDomainName.my.site.com, and you enter jewelry, the URL becomes MyDomainName.my.site.com/jewelry.
9. Click **Start Selling**.
    
    The Pay Now store is created, and you’re placed on the store home page where you see a list of tasks.
10. Brand your store.
    1. Enter a URL for a branding site, or click **Skip**. Upload any logos or images, and specify any other branding in the fields provided.
    2. Finish branding setup.
11. Set up checkout so your store can accept payments.
    1. In the Payments section of the Checkout page, click **Add a Merchant Account**.
    2. Select the configuration option that fits your situation, and follow the guided steps to link the merchant account to a payment gateway.
        
        If you use an existing payment gateway account, it must be one that was previously established from Salesforce Payments.
    3. Refresh your browser page, and check the merchant account status. If the status is Restricted, click **Complete Setup**, and complete the registration at the payment gateway.
    4. After you return to the checkout page, refresh your browser page and confirm that the status is Complete.
12. (Optional) Select payment methods. Credit cards are available by default. To add other options, click **Add Payment Methods**, make your selections, and save your changes.
13. If you add PayPal as a payment method, modify your PayPal account so that customers have to provide a contact phone number during checkout.
    1. Log in to your PayPal account from your account settings.
    2. Select **Website payments** | **Website preferences**.
    3. Turn on Contact Telephone Number.
14. To send customers to a payment page that shows their purchased items, add products to your Pay Now store. The products that you add must be active in the store’s price book.
    
    The Pay Now payment page with products is available only with Payments and Commerce.
15. (Optional) To dynamically hide the shipping address fields for non-physical services and digital goods, under Pay Now, turn on **Hide Shipping Address**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/images/icon_note.png)
    
    Note This feature is ideal for renewals and recurring revenue services, and buyers won’t be able to use this payment method with the After Pay or Clear Pay payment method where the shipping address is a mandate.
16. Complete any other store setup tasks.
17. Make your store available online by clicking **Activate**.
    
    A Pay Now URL is linked to the active store. You can verify the URL on the Payments page in Setup ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/comm_setup_icon_no_border.png).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/images/icon_important.png)

Important If you have more than one Pay Now store, the Pay Now Site URL on the Payments page must be for the store in use. Otherwise, you can't generate payment links. The Pay Now Site URL is on the Payments page in Setup ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/comm_setup_icon_no_border.png).

After your store is ready, create payment links that direct customers to a payment page to complete a transaction. You can send links to your customers directly or associate them with any Salesforce record to integrate payments into any existing work flow.

#### See Also

- [Salesforce Payments Licenses](https://help.salesforce.com/s/articleView?id=commerce.payments_license_options.htm&type=5&language=en_US)
- [Pay Now Payment Links](https://help.salesforce.com/s/articleView?id=commerce.pay_now_payment_link_overview.htm&language=en_US)
- [Generate a Payment Link for a Single-Currency Org](https://help.salesforce.com/s/articleView?id=commerce.pay_now_single_currency_link.htm&language=en_US)