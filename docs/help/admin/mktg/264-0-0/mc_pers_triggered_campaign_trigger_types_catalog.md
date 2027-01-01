---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e115a6eb78be7177eb2147ec1a491f66caa3c47d522c84f3884f6618477bcf1
title: Catalog Triggers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_triggered_campaign_trigger_types_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_trigger_types_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56a940a2e635706343d0f7a8c26cdbbf44c1929f7c0b8b865994404572ef6bfd
description: A catalog trigger activates a campaign based on updates or changes to item data in your catalog. The trigger activates after a change in your catalog, but what drives the trigger is the amount of time the user views an item before the catalog change occurs.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Catalog Triggers

A catalog trigger activates a campaign based on updates or changes to item data in your catalog. The trigger activates after a change in your catalog, but what drives the trigger is the amount of time the user views an item before the catalog change occurs.

- **[New Item in High-Engagement Category Trigger](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_trigger_high_engagement_category_new_item.htm&release=264.0.0&type=5)**  
    Reach users when you add a catalog item in a category that they’ve expressed high interest in. This trigger checks for new items in the user’s high-engagement categories every 6 hours and activates if the user hasn’t viewed any of the items for the specified minimum view time. A high-engagement category is based on behavior criteria that you set, such as view time and a minimum number of items purchased.
- **[Product Back in Stock Trigger](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_trigger_product_back_in_stock.htm&release=264.0.0&type=5)**  
    Use this trigger to reach customers when an out-of-stock product that they viewed becomes available. The user must have viewed the product while it was out of stock for a minimum amount of time within a specified number of days. The trigger checks for products that are back in stock every hour.
- **[Product Expiring Soon Trigger](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_trigger_product_expiring_soon.htm&release=264.0.0&type=5)**  
    Use this trigger to reach customers when a product that they spent time viewing but didn’t purchase will no longer be available. The user must have viewed the product for a minimum amount of time within a specified number of days. Marketing Cloud Personalization uses the minimum view time to filter out customers that look at a product only for 1 second before they navigate away. Before activating the trigger, Personalization checks that the user didn’t purchase the product and that the product has at least 5 minutes until expiration.
- **[Product Price Reduction Trigger](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_trigger_product_price_reduction.htm&release=264.0.0&type=5)**  
    Use this trigger to reach customers when a product they viewed but didn’t purchase drops in price. The user must have viewed the in-stock product (the product’s inventory count or units in stock value is greater than zero, null, or empty) for a minimum amount of time within a specified number of days. Marketing Cloud Personalization uses a minimum view time to filter out customers that look at a product only for 1 second before they navigate away. The trigger checks every 30 minutes for qualifying products that have a price drop greater than the configured minimum price percent reduction.
- **[Product Low Inventory Trigger](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_trigger_product_low_inventory.htm&release=264.0.0&type=5)**  
    Use this trigger to reach customers when a product they spent time viewing but didn’t purchase has a low inventory. The user must have viewed the product for a minimum amount of time within a specified number of days. Marketing Cloud Personalization uses the minimum view time to filter out customers that look at a product only for 1 second before they navigate away. The trigger checks every hour for qualifying products that have an inventory count below the configured threshold.