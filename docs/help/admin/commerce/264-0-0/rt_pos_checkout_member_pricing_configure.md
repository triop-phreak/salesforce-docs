---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41527ead45fa213435ba98553c49a98454fb13be6c8fb7043dea0468c5b88346
title: Configure Member Pricing in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_checkout_member_pricing_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_member_pricing_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24c67ff663603eb12ff48870b478cf5ea32baad04b4014c3c82dadc99233e455
description: Offer discounted pricing to customers who belong to a qualifying customer group, such as loyalty program members. Configure the customer group in CMS, and the POS app automatically applies member pricing during checkout.
products:
  - Commerce
release: "264"
---
# Configure Member Pricing in Point of Sale

Offer discounted pricing to customers who belong to a qualifying customer group, such as loyalty program members. Configure the customer group in CMS, and the POS app automatically applies member pricing during checkout.

This feature is available in POS app builds 12.5.1 and later.

1. Configure member pricing for the POS app.
    1. In CMS, go to **Store Management** | **Store Settings** | **Checkout**.
    2. Expand **Membership**.
    3. In the **Membership Customer Group** field, enter the string value of the customer group that you want to treat as members.
    4. Save your changes.
2. Show member pricing on the POS app.
    1. To show member prices in the app, in CMS go to **Modules** | **In-Store Fulfillment** and turn on **Display Store Price**.
    2. To control how member prices derive from your feeds, in CMS go to **Store Management** | **Store Settings** | **Search** and configure **Enrich Store Pricing to Product**.

On the product list and product detail pages, the member price appears automatically for products that have one.

![Product list or product detail page showing the member price.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_checkout_member_pricing_plp.png)

In the cart, member prices apply when a store associate logs in a member customer or scans a membership card.

![Cart showing member pricing applied.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_checkout_member_pricing_cart.png)