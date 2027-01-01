---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2829bbd7cc22c26f9e4687bb6e3de84401fee490f076d00dbf72fe14b71214b4
title: Subscription Products and Pricing for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_subscriptions_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21c8279b10a551f4f15a4f506f8d42af93015149d51714919e8719c713c1423e
description: Create, manage, and sell digital products in your B2B store through an integration with Revenue Cloud. Bill and collect payment from customers on a defined schedule, and manage subscription pricing policies. Only authenticated users can check out a cart with subscription items.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Subscription Products and Pricing for B2B Stores

Create, manage, and sell digital products in your B2B store through an integration with Revenue Cloud. Bill and collect payment from customers on a defined schedule, and manage subscription pricing policies. Only authenticated users can check out a cart with subscription items.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Commerce Subscriptions and Salesforce Pricing features are included in orgs with either a Commerce Growth license or a Commerce Advanced license, along with a Revenue Cloud Advanced license. To purchase these licenses, contact your Salesforce account representative.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note If you're switching from Subscription Management to Commerce Subscriptions, enable the CommerceRLMSubscriptions permission, turn off the CommerceSubscriptionsPlus permission in your org and switch your pricing engine to use Advanced Pricing and turn on High Scale Orders. See [Advanced Pricing for Commerce Powered by Revenue Cloud](https://help.salesforce.com/s/articleView?id=commerce.comm_advanced_pricing_for_commerce_stores.htm&language=en_US) and [Enable High Scale Orders for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_high_scale_order_enable.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note You can't use Commerce Subscriptions in a store built on an Aura template. You can migrate your store from an Aura template to an LWR template. See [LWR and Aura Store Templates](https://help.salesforce.com/s/articleView?id=commerce.comm_lwr_aura_comps.htm&language=en_US).

Before you begin setting up subscription products, make sure that you have a B2B store that is ready to sell using Custom Checkout and configured to use Salesforce Payments.

Watch this video playlist on a new tab to help you set up subscriptions for your B2B Commerce store: [B2B Commerce Store Subscriptions](https://www.youtube.com/playlist?list=PLFRq91y74OEc).

These are the high-level steps to set up subscriptions in your B2B store.

1. [Assign permissions to use Commerce subscriptions](https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_access.htm&language=en_US). Make sure that merchants have the necessary permissions to use billing, payments, and taxes in your store.
2. Turn on selling subscriptions for B2B stores. Integrate with Revenue Cloud, turn on Salesforce Pricing, and configure billing, payments, shipping, and taxes in your store.
    1. [Set up billing for Commerce Subscriptions](https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_setupbilling.htm&language=en_US).
    2. Turn on CartCalculateAPI (CCA) to access the Salesforce Pricing tab in Store Settings. See [Cart Calculate API](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/cart-calculate-api.html).
    3. [Enable Salesforce Pricing and subscriptions in your org](https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_enableSalesforcePricing.htm&language=en_US).
    4. [Create a default pricing procedure in your org](https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_defaultpricingprocedure.htm&language=en_US).
    5. [Set field-level security and read access for buyers](https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_fieldlevelsecurity.htm&language=en_US).
    6. [Automate post-order management for subscriptions](https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_postordermanagement.htm&language=en_US).
    7. [Configure Commerce pages to support subscriptions](https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_configure_pages.htm&language=en_US).
    8. [Configure checkout to support subscriptions for B2B stores](https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_checkout.htm&language=en_US).
3. [Configure subscription shopping in a Commerce store](https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_configure_shopper_experience.htm&language=en_US). Update the store pages to enable buyers to subscribe to products and view and manage their subscriptions.
4. [Create a digital subscription product in a Commerce store](https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_create.htm&language=en_US). Set up the digital products in your store as one time, evergreen (non-expiring), or term-based (expiring) subscription products by adding a proration policy and subscription selling model to the product.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)
    
    Note You can't create subscriptions for physical products.
5. [Refresh price book entries](https://help.salesforce.com/s/articleView?id=commerce.comm_refresh_your_b2b_or_d2c_store_pricing_decision_table.htm&language=en_US).

After you've set up Commerce subscriptions in your store, merchants can set up price adjustments, and generate invoices.