---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 484bf9d81bd9b7e80bc956a68a73411e6e8a7cd09deb1f1dd046f53ecfc3ab54
title: Set Up Marketing Triggers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_set_up_retail_triggers.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_retail_triggers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57a4bfa29a09f0b596404ab9d46d8e52d0e62221fa6d240077a0f6d1f76ca9f0
description: Drive conversions with retail marketing triggers and unique coupon codes. Configure triggers to detect shopper behaviors and events, then send personalized messages across channels. Create a coupon list so each recipient gets a unique code in your marketing emails.
products:
  - Marketing
release: "264"
---
# Set Up Marketing Triggers

Drive conversions with retail marketing triggers and unique coupon codes. Configure triggers to detect shopper behaviors and events, then send personalized messages across channels. Create a coupon list so each recipient gets a unique code in your marketing emails.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

Configure marketing triggers to detect shopper behaviors and events such as abandoned carts, product browsing, inventory changes, and price drops. Then send personalized messages across channels.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_important.png)

Important Marketing triggers use data transforms, and Data 360 charges credits for each transform run. A higher trigger frequency runs the transform more often, which can increase your org's credit consumption. Credits consumed are proportional to the number of records processed for the data model objects (DMOs) mapped to a trigger. See [Billing Considerations for Data Transforms](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_transforms.htm&type=5&language=en_US).

## Flow Configuration for Triggers

When marketers use marketing triggers in flows, the trigger exposes contextual data in the flow event resource. Marketers can use this data to personalize message content and build flow orchestration, for example, sending messages only for high-value products or carts. Here are some ways to optimize your flows.

On the flow start element, set a re-entry condition to control whether a shopper can enter the same flow again.

- Never: A shopper enters the flow one time.
- After completion: A shopper can have only one active occurrence of the flow. The shopper can enter the flow again after that occurrence finishes.
- Always: A shopper can have more than one active occurrence of the flow at the same time.

Set an exit condition on another automation event to remove a shopper from the flow when that event occurs. For example, exit the flow when a shopper places an order, or exit an abandoned product browse flow when the shopper qualifies for the abandoned shopping cart trigger so a separate cart flow can message the shopper. To exit the flow when the shopper places an order, add the order event as an exit condition in the flow start node. If existing automation events don’t exist for the required use case, define a custom event with engagement signals, which can also be used for flow exit conditions.

- **[Set Up an Abandoned Shopping Cart Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_abandoned_shopping_cart_trigger.htm&release=264.0.0&type=5)**  
    Configure an abandoned shopping cart trigger to re-engage shoppers who add items to a cart, but leave before completing their purchase.
- **[Set Up an Abandoned Page Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_abandoned_page_trigger.htm&release=264.0.0&type=5)**  
    Configure an abandoned page trigger to reach visitors who view key pages and leave before completing a desired action. Use this trigger for high-value pages such as signup, plan comparison, or checkout- related pages.
- **[Set Up an Abandoned Product Browse Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_abandoned_product_browse_trigger.htm&release=264.0.0&type=5)**  
    Configure an abandoned product browse trigger to engage shoppers who view products or product categories, but leave without adding items to their cart or making a purchase.
- **[Set Up a Product Back In Stock Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_product_back_in_stock_trigger.htm&release=264.0.0&type=5)**  
    Configure a product back in stock trigger to notify subscribed shoppers when an unavailable product becomes available again.
- **[Set Up a Product Low Inventory Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_product_low_inventory_trigger.htm&release=264.0.0&type=5)**  
    Configure a product low inventory trigger to notify shoppers when product inventory falls below a defined threshold.
- **[Set Up a Product Price Drop Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_product_price_drop_trigger.htm&release=264.0.0&type=5)**  
    Configure a product price drop trigger to notify shoppers when the products they viewed are reduced in price.
- **[Set Up a New Product in High Engagement Category Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_new_product_in_high_engagement_category.htm&release=264.0.0&type=5)**  
    Configure a new product in high engagement category trigger to notify shoppers when a new product becomes available in a category they engage with the most.
- **[Set Up a Birthday Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_birthday_trigger.htm&release=264.0.0&type=5)**  
    Configure a birthday trigger to reach customers on their birthday or a set number of days before it. This trigger runs every day.
- **[Set Up a First Purchase Anniversary Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_anniversary_trigger.htm&release=264.0.0&type=5)**  
    Configure a first purchase anniversary trigger to reach customers on the anniversary of their first purchase or a set number of days before it.
- **[Set Up a Visitor Conversion Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_visitorconversion_trigger.htm&release=264.0.0&type=5)**  
    Configure a visitor conversion trigger to reach customers who visit your website a minimum number of times in a set period, but don't purchase or view a product page in that time. Salesforce evaluates your customers every day and automatically launches a personalized, multichannel journey when a shopper qualifies, so what once took days of segment building and journey wiring now takes minutes with no custom development.
- **[Set Up a Reengagement Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_reengagement_trigger.htm&release=264.0.0&type=5)**  
    Configure a reengagement trigger to win back previously active customers who were engaged before a lookback period, but not within it.
- **[Set Up a Replenishment Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_replenishment_trigger.htm&release=264.0.0&type=5)**  
    Configure a replenishment trigger to remind customers to reorder a consumable product as they approach the end of its consumption cycle.
- **[Create a Flow for Your Triggers from a Template](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_flow_templates.htm&release=264.0.0&type=5)**  
    Create a flow from a flow template to send trigger messages without starting from scratch. Each template includes ready-to-use email content, and merges field values such as {First Name} are personalized from the event payload when the flow runs. With a template, marketers launch a personalized, multichannel journey when a customer qualifies, without building audience segments or writing custom code.
- **[Configure Custom Engagement Values for Marketing Triggers](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_custom_dmo_values.htm&release=264.0.0&type=5)**  
    Retail marketing triggers detect shopper actions, such as viewing a product or adding an item to a cart, from engagement values in your data model. If your data uses values other than the defaults, configure custom engagement values so that your triggers build audiences from your own data instead of hard-coded defaults.
- **[Order Lifecycle API Automation Events](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_api_events_overview.htm&release=264.0.0&type=5)**  
    Use Order API events to start an automation event-triggered flow when an order lifecycle event occurs in an external commerce system. Order lifecycle API events provide an API-first approach to marketing automation, allowing merchant systems to trigger flows instantly when order-related events occur. This enables marketers to respond in real time with automated customer communications for order-based activities. Marketers can also use order data from the API payload to personalize the customer experience
- **[Set Up a Marketing Trigger on a Website with Salesforce Interactions SDK](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_triggers_web_sdk.htm&release=264.0.0&type=5)**  
    Send an abandoned cart email to eligible shoppers who opted in to marketing. Connect your custom commerce website to Data 360, capture shopper activity with the Salesforce Interactions SDK, create the abandoned cart trigger, and build a flow that sends the email.