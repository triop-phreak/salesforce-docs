---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e306a0a02625a350ca8921b967e068511cd71c8a8a2de2028c47f66f347af38
title: Commerce Subscriptions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comm_subscriptions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_subscriptions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 460b9dc7588ff74423c82ceb16080f96578295ca296c2b2809e8901a7f3b2f2a
description: Sell subscriptions with more flexibility and pricing control. Let buyers configure subscription products and bundles, and drive sales with promotions that target specific product selling models. Set exact prices with override adjustments, apply volume-tiered pricing adjustments, and extend contract pricing and pricing procedure plans across the subscription lifecycle.
products:
  - Cross Cloud
release: "264"
---
# Commerce Subscriptions

Sell subscriptions with more flexibility and pricing control. Let buyers configure subscription products and bundles, and drive sales with promotions that target specific product selling models. Set exact prices with override adjustments, apply volume-tiered pricing adjustments, and extend contract pricing and pricing procedure plans across the subscription lifecycle.

- **[Offer Configurable Subscription Products and Bundles](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_configurable_subscription_products.htm&release=264.0.0&type=5)**  
    Give buyers more flexibility when purchasing subscriptions by letting them configure subscription products and bundles. Buyers can select options such as the product selling model and subscription term, and use dynamic attributes to configure the product or multi-product subscription bundle before adding it to the cart.
- **[Set Exact Prices for Subscription Products with Override Adjustments](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_subscription_override_adjustment.htm&release=264.0.0&type=5)**  
    Set a fixed selling price for subscription products instead of calculating a discount from the current product price. Use the Override adjustment type to specify the exact price for each product selling model.
- **[Drive Subscription Sales with Promotions (Pilot)](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_subscription_promotions.htm&release=264.0.0&type=5)**  
    Offer promotions on subscription purchases and positive amendments, and target specific product selling models, such as monthly or yearly. B2B Commerce evaluates applicable automatic promotions during subscription purchases, amendments, and renewals.
- **[Apply Contract Pricing Across a Subscription's Lifecycle](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_subscription_contract_pricing.htm&release=264.0.0&type=5)**  
    Contract pricing for subscription products now applies when buyers amend, renew, or cancel a subscription. After an order is placed, the contract is stamped on the order line item and used for subsequent amend, renew, and cancel operations.
- **[Extend Pricing Procedure Plans to Subscription Products](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_subscription_pricing_procedure_plans.htm&release=264.0.0&type=5)**  
    Pricing Procedure Plans now support subscription products and their amend, renew, and cancel operations. Pre-execution and post-execution Apex hooks also run during subscription lifecycle and Configurator flows, so you can apply custom pricing logic consistently.
- **[Apply Pricing Adjustments to Subscription Products](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_subscription_pricing_adjustments.htm&release=264.0.0&type=5)**  
    Volume-tiered pricing adjustments now apply to subscription products in purchase, amendment, and renewal flows. Use the same pricing rules for subscription and non-subscription products to manage pricing across mixed catalogs, with support for both standard and contract pricing.
- **[Negotiate Subscription Pricing with Request for Quote](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_subscription_rfq.htm&release=264.0.0&type=5)**  
    Let buyers request quotes for subscription products from a product detail page or the cart. After a sales rep approves the negotiated pricing and terms, the buyer can place the order at the quoted price. The quoted price carries forward to renewals and quantity increases. Previously, you couldn't request a quote for a subscription product.