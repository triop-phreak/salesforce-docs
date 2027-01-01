---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bc7866e6e66d512e95a13dd1515f522e12a3fe20e25a3c34c4d927203058845
title: Calculate Advanced Pricing for Sales Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_orders_pricing_calculate_advanced_pricing_sales_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_orders_pricing_calculate_advanced_pricing_sales_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b1f260f92468b17c8de120c93604151de39676754d761861ba9e39abab6367e
description: Enable your sales reps to calculate precise prices for orders using enterprise-grade pricing capabilities that can be configured to mirror the pricing logic in your ERP system. The engine supports over 35 pricing calculation types, including customer hierarchies, multiple units of measure, volume-based discounts, promotions, and surcharges. Prices match ERP invoices exactly, reducing disputes and eliminating manual calculations.
products:
  - Cross Cloud
release: "264"
---
# Calculate Advanced Pricing for Sales Orders

Enable your sales reps to calculate precise prices for orders using enterprise-grade pricing capabilities that can be configured to mirror the pricing logic in your ERP system. The engine supports over 35 pricing calculation types, including customer hierarchies, multiple units of measure, volume-based discounts, promotions, and surcharges. Prices match ERP invoices exactly, reducing disputes and eliminating manual calculations.

**Where:** This feature is available in Lightning Experience for Automotive, Consumer Goods, and Manufacturing.

**Who:** To set up and use pricing, users need the Advanced Pricing, BRERuntimeAddOn, BREDesignerAddOn, Salesforce Pricing Admin, Salesforce Pricing Design Time User, Salesforce Pricing Manager, Salesforce Pricing Run Time User, Context Service, Data Processing Engine, and supporting licenses.

**Why:** The pricing engine uses a hierarchical search sequence to find the most specific applicable price for each transaction, searching from customer-specific rules and promotional pricing down to general base pricing. For example, you can configure a pricing condition that applies a customer-tier volume discount, layers a promotional discount on top, and adds region-specific surcharges, all calculated automatically in a single transaction. These enterprise-grade capabilities can be configured to mirror the pricing logic in your ERP system, ensuring consistency across your quote-to-cash process and supporting complex scenarios out of the box.

**How:** In Setup, turn on **Advanced Pricing**, enable Context Definitions, and configure Salesforce Pricing. Load your ERP pricing data, then add the Pricing Details component to Order record pages so users can view the full pricing calculation for each transaction.

For more details, see [Drive Accurate Order Capture with Integrated Pricing](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_for_telesales.htm&type=5&language=en_US)

#### See Also

- [_Salesforce Help_: Penny Perfect Pricing](https://help.salesforce.com/s/articleView?id=xcloud.ppp_parent.htm&type=5&language=en_US)