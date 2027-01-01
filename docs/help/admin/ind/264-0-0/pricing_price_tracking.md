---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fe2b001571a8cf4d21950a3e31734665ff0d811ddf48e3ca03ee330904a838d
title: Track Price Ranges for Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_price_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_price_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b8b98dfeeaaf884fce9fb93c80fe5895a776063aa45d8a1ae82682406da6bd6
description: Ensure transparent pricing policies and comply with regional directives by tracking a product's minimum and maximum prices over time using the Price Tracking element.
products:
  - Revenue Cloud
release: "264"
---
# Track Price Ranges for Products

Ensure transparent pricing policies and comply with regional directives by tracking a product's minimum and maximum prices over time using the Price Tracking element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

By tracking and showcasing a product's historical price fluctuations, like its lowest and highest price points over the last 30 days, customers gain a comprehensive understanding, empowering them to make informed purchasing decisions.

When you use the Price Tracking element, the fetched minimum and maximum prices are stored in the Product Price Range object. If a product's price frequently changes within a day, its daily price range is recorded in the Product Price History Log object. A product's price is determined by its combination with an associated price book, its product selling model, and the transaction currency.

- **[Configure Price Tracking History](https://help.salesforce.com/s/articleView?id=ind.pricing_set_price_history_tracking.htm&release=264.0.0&type=5)**  
    Track the minimum and maximum prices of a product over a period to help your users make well-informed buying decisions.
- **[Update Your Product Price Range Entries Decision Table](https://help.salesforce.com/s/articleView?id=ind.pricing_update_your_product_price_range_entries_decision_table.htm&release=264.0.0&type=5)**  
    For users who previously enabled minimum price tracking, update your decision table to include the newly introduced option for tracking maximum prices. If you enable maximum price in Price Tracking History settings without this update, your pricing procedure will fail during execution.
- **[Price Tracking Actions](https://help.salesforce.com/s/articleView?id=ind.pricing_price_tracking_actions.htm&release=264.0.0&type=5)**  
    The price tracking element performs actions to help you fetch and record your product’s price range. Based on your business needs you can perform the required action using a pricing procedure.