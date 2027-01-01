---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fe619ab17bf3cbeb46da0c159a89d7e4dba9e13ac4ca1b05952dc3cb7f9261d
title: Price Books and Cost Books
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_price_books_and_cost_books.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_price_books_and_cost_books.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b90f2c5f347b9a2236e8e536d4ddb471cf9fbe57173db6b9a9cb3c4aecca313
description: Track the expenses associated with manufacturing a product in a cost book, and record the product's selling price in a price book. You can have multiple price books and cost books in your Salesforce org.
products:
  - Revenue Cloud
release: "264"
---
# Price Books and Cost Books

Track the expenses associated with manufacturing a product in a cost book, and record the product's selling price in a price book. You can have multiple price books and cost books in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

Salesforce Pricing provides a predefined standard price book; however, you can create your own standard price book using the Price Management app. An organization must have a price book to track its products, but a cost book is optional.

It’s important to distinguish between cost books and price books. The primary difference is:

- **Price Books** define the selling prices of products and services for various customer segments or channels.
- **Cost Books** focus on internal expenses incurred by the business.

- **[Define Prices in Price Books](https://help.salesforce.com/s/articleView?id=ind.pricing_define_prices_in_price_books.htm&release=264.0.0&type=5)**  
    A price book is essentially your company's master product catalog, containing a complete list of your products and services along with their specific selling prices.
- **[Define Costs in Cost Books](https://help.salesforce.com/s/articleView?id=ind.pricing_define_costs_in_cost_books.htm&release=264.0.0&type=5)**  
    A cost book acts as a detailed expense tracker for your products. Think of it as the place where you record every cost associated with creating or delivering a product or service. Within a cost book, you create individual entries for each specific expense, such as the cost of raw materials, manufacturing, or shipping. These detailed cost entries are then linked directly to the corresponding product in your catalog, giving you a clear, itemized view of what it truly costs to bring that item to market.