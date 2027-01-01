---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0569687110532f4999999900977b4917766c9e5061918c94f8c259cb2c17b50d
title: Configure Commerce Pages to Support Subscriptions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_subscriptions_configure_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_configure_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da3412c69eac2d6aebaef8968319ad8246e9aa1809983e6c092860055bf11a4d
description: To create subscription products in a B2B store, modify the Price Book Entry and Product page layouts to show the product selling model option. After you modify these page layouts, you can create subscription product selling models and subscription products.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Configure Commerce Pages to Support Subscriptions

To create subscription products in a B2B store, modify the Price Book Entry and Product page layouts to show the product selling model option. After you modify these page layouts, you can create subscription product selling models and subscription products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong> and <strong>Developer</strong> editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: B2B Commerce</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Add shipping and asset fields to the Product page layout.
    1. At the top of the page, click ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png) and select **Setup**.
    2. Select Object Manager, and in the Quick Find box, enter and select **Product**.
    3. Go to **Page Layouts** and select **Product Layout**.
    4. Drag the Shipping Charge Not Applicable and Is Assetizable fields to the Product Detail section.
    5. Save your changes.
2. Add the Product Selling Model tab to the pricing workspace to manage subscription pricing.
    1. At the top of the page, click ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png) and select **Setup**.
    2. Select Object Manager, and in the Quick Find box, enter and select **Price Book Entry**.
    3. Click **Fields**.
    4. Drag the Product Selling Model tab to the Fields section.
    5. Save your changes.
3. Add the Product Selling Model tab to the Product page to add subscription pricing to a product.
    1. At the top of the page, click ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png) and select **Setup**.
    2. Select Object Manager, and in the Quick Find box, enter and select **Product**.
    3. Go to **Page Layouts** and select **Product Layout**.
    4. Under **Product Layout**, select **Related Lists**.
    5. Drag the Product Selling Model Option tab to the Related Lists section.
    6. Under Product Layout, select **Fields**.
    7. Drag the **IsAssetizable** field to the Product Detail section.
    8. Save your changes.

Now that the Price Book Entry and Product pages can support selling subscriptions, make sure your store’s checkout settings support subscriptions. See [Configure Checkout to Support Subscriptions for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_checkout.htm&language=en_US).

#### See Also

- [Add Related Lists to the Price Book Entry Page for Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_pbe_page_layout.htm&language=en_US)