---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6eb9419846299c0d44b53cd37947e7ba67f2e7a2303bcaabc559fc6c7934360a
title: Set Up Salesforce Payments for B2B Checkout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_add_merch_acct.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_add_merch_acct.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b145ceaa56734199c19041a702ae74981b82753329bd14add5ba039f5d66a46
description: If you created a B2B store with an LWR template, we recommend using Salesforce Payments, our native payment service. Salesforce Payments includes safeguards for transactions, express payment options, and a saved payment option. It provides two components—Salesforce Payments and Express Checkout, which you can add to your checkout page to collect payment information. These components automatically pull in the accepted payment methods that you configured for your store, and they provide fraud protection by using 3D Secure authentication.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Set Up Salesforce Payments for B2B Checkout

If you created a B2B store with an LWR template, we recommend using Salesforce Payments, our native payment service. Salesforce Payments includes safeguards for transactions, express payment options, and a saved payment option. It provides two components—Salesforce Payments and Express Checkout, which you can add to your checkout page to collect payment information. These components automatically pull in the accepted payment methods that you configured for your store, and they provide fraud protection by using 3D Secure authentication.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

For details about payment methods that Salesforce Payments supports for B2B Commerce, see [Payment Methods for B2B Commerce](https://help.salesforce.com/s/articleView?id=commerce.payments_types.htm&language=en_US).

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_tip.png)

Tip If you’re setting up a B2B store for the first time, bypass this process and instead let the Commerce Setup Assistant turn on and configure Payments for your org. For more information, see [Video: Choose Your Checkout Solution](https://help.salesforce.com/s/articleView?id=commerce.comm_checkout_container.htm&type=5&language=en_US) and [Set Up a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_quick_start.htm&type=5&language=en_US).

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Click **Settings** | **Checkout**, and then click the **Payments** tab.
3. On the Salesforce Payments tile, click **Configure**. If you don’t see a Salesforce Payments tile, contact your Salesforce account executive.
4. Set up a merchant account by following the guided account setup.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_important.png)
    
    Important After you create a merchant account, you can’t delete it.
    
    You connect the merchant account to a payment gateway that handles payment processing. If you connect your merchant account to Stripe, the Stripe account that you link to must be an account established for Salesforce Payments and not a standard account that you purchased through Stripe.
5. To integrate Adyen with your store, add your store's URL to Adyen's allowlist.
    
    1. Go to ![setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png) and select **Setup**.
    2. In the Quick Find box, type and select **Payments**.
    3. Under Register your store with Adyen, select your store from the list to add your store's URL to Adyen's allowlist.
    
    ![Adyen setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/payments_register_your_store_with_Adyen.png)
6. To offer PayPal and Venmo, complete the additional setup.
    
    Connect your merchant account to a separate PayPal business account with a unique email address. You can’t have two merchant accounts that use the same PayPal account within an org.
7. If you've linked the merchant account to a PayPal account, modify your PayPal account so that customers have to provide a contact phone number during checkout.
    1. Log in to your PayPal account, and go to account settings.
    2. Select **Website payments** | **Website preferences**, and set Contact Telephone Number to **On (required field)**.
8. (Optional) If your business operates in multiple geographies, add a merchant account for each geography. From the Payments app, click **Settings** | **Add Account**, and follow the guided setup.
    
    ![Payments merchant accounts list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/payments_merchant_acct_list.png)
9. Create a payment method set, which groups payment methods that customers can use at your store.
    
    You can customize payment method sets for stores in specific geographies or to target specific customers. You can also assign multiple payment method sets to a merchant account to customize the payment experience for multiple stores with different payment requirements.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_important.png)
    
    Important If you assign a payment method set to a store don’t delete it. Deleting a payment method set in use can cause unexpected behavior.
10. (Optional) To add more payment method sets, select the **Related** tab of the merchant account record, and click **New**.
    
    ![Payment method set viewed from merchant account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/payment_method_set_merchant_view.png)
    
    If you migrated from the Salesforce Payments managed package, and you don't see a payment method sets related list, add it. Go to Object Manager in Setup, and add it to the merchant account page layout.

After you configure Payments, customize how you collect payment and billing details from your customers during checkout. See [Collect Payment Information During Checkout](https://help.salesforce.com/s/articleView?id=commerce.comm_checkout_customize_payments.htm&type=5&language=en_US).