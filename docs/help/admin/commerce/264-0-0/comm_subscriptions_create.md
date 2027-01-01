---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9108951653de05e5490b979392c6ebbf13945b7d3d67aa119573122018fb23e
title: Create a Digital Subscription Product in a Commerce Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_subscriptions_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 895e9d059d1f0e8182b178018619651d73cb2813de11db4e26e10b31e96bf388
description: You can create a one-time, evergreen (non-expiring) subscription, or a term-defined (expiring) subscription for digital products. To create a subscriptions product for a B2B store, you first must create a proration policy and a subscription Product Selling Model (PSM). Then you can add the policy and PSM to an existing or a new product that you want to sell as a subscription.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Create a Digital Subscription Product in a Commerce Store

You can create a one-time, evergreen (non-expiring) subscription, or a term-defined (expiring) subscription for digital products. To create a subscriptions product for a B2B store, you first must create a proration policy and a subscription Product Selling Model (PSM). Then you can add the policy and PSM to an existing or a new product that you want to sell as a subscription.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong> and <strong>Developer</strong> editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: B2B Commerce</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Ensure you configure a base price for your product. If a product only has a PSM with no base price, the price doesn't show on Search or Category pages.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

This task assumes that you’ve enabled Salesforce Pricing for B2B Stores and Subscriptions for your org, and configured your price book and product pages to support subscriptions. See [Enable Salesforce Pricing and Subscriptions in Your B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_subscription_enableSalesforcePricing.htm&language=en_US) and [Configure Commerce Pages to Support Subscriptions](https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_configure_pages.htm&language=en_US).

Watch the video to help you create a digital subscription product for your store.

If you can’t watch the video in full screen, open the video on a new tab: [Create a Digital Subscription Product](https://play.vidyard.com/dYuLpgLuGRhnxuVum2beMe).

1. Create a proration policy.
    
    A proration policy defines how to handle a subscription price that can’t be equally divided across a pay period. You can add the remaining balance to the beginning or end of the subscription payment. For example, for a 4-month subscription term that costs $107.55, a shopper can pay $26.85 for 3 months and $27.00 for the first or last month.
    
    1. From App Launcher, find and select **Proration Policies**.
    2. Click **New**, and enter a name for the proration policy.
    3. For Remainder Strategy, select whether you want to add the remaining amount to the first or last subscription payment.
    4. For Proration Policy type, select **Standard Time Periods**.
        
        A customer can’t start the subscription in the middle of a term, so don’t select Allow partial proration periods.
    5. Save your changes.
2. Create a subscription product selling model for your digital products.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)
    
    Note You can't create subscriptions for physical products.
    
    1. In the navigation sidebar, select a store from the Store dropdown.
    2. Select **Merchandising** | **Pricing**.
    3. On the Product Selling Models tab, click **New** and name the model.
        
        To make the model easy to identify, include the subscription type and pricing term in the name. For example, Evergreen Monthly or Term-Defined Yearly.
    4. For Selling Model Type, select **One Time**, **Term-Defined**, or **Evergreen**.
    5. For Pricing Term Unit, specify how often the customer should be billed for their susbcriptions and enter **1** for the pricing term.
    6. Set the status to **Active**.
    7. Save your changes.
3. Create a new subscription product.
    
    If you have an existing products you want to mark as a subscription product, skip to step f.
    
    1. Select **Merchandising** | **Products**.
    2. Click **New**.
    3. Fill out the product details.
    4. To exclude the subscription from shipping charges, select **Shipping Charges Not Applicable**.
    5. Select IsAssetizable for subscription products, and make sure **IsAssetizable** isn't selected for any product with "shipping" in the name.
        
        If you don't see these checkboxes, make sure these fields are added to the Product Page Layout in Object Manager. See [Configure Commerce Pages to Support Subscriptions](https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_configure_pages.htm&language=en_US).
    6. Save your changes.
    7. From **Merchandising** | **Products**, open the new or existing subscription product.
    8. On the Edit Product page, click **Go to global product record**.
    9. On the Related tab, in the Product Selling Model option section, click **New**.
    10. Search for and select the product selling model and proration policy.
    11. Save your changes.
4. Add the subscription product to your store’s price book.
    1. Select **Merchandising** | **Products**.
    2. Select the subscription product that you want to add to your price book.
    3. On the Edit Product page, select **Go to global product record**.
    4. On the Related tab, in the Price Books section, click **Add Standard Price**.
    5. Search for and select the product selling model for the subscription product.
    6. For Price Book, select your store's price book and enter a list price.
    7. (Optional) Select a currency.
    8. Save your changes.

After you create your subscription products, refresh the pricing decision tables. For more information, see [Refresh Your B2B Store Pricing Decision Table](https://help.salesforce.com/s/articleView?id=commerce.comm_refresh_your_b2b_or_d2c_store_pricing_decision_table.htm&language=en_US).

#### See Also

- [Products and Pricing](https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_store_data.htm&language=en_US)
- [Products](https://help.salesforce.com/s/articleView?id=commerce.comm_products_intro.htm&language=en_US)
- [Add a Product to a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_products_create.htm&language=en_US)
- [Refresh Your B2B or D2C Store Pricing Decision Table](https://help.salesforce.com/s/articleView?id=commerce.comm_refresh_your_b2b_or_d2c_store_pricing_decision_table.htm&language=en_US)