---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3140d9bc12798cfbeeb0a3078d1b4f2476d019595a1c9614b40f42caffe2f4f7
title: Configure Pricing Elements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/configure_pricing_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.configure_pricing_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c719fa51ece5c971f7f1eebd0fa2b3b860aae2f390572a0978bd996e4103ab5
description: Pricing elements are the building blocks of a pricing procedure. A new pricing procedure is always blank, and each added element forms a step in the pricing procedure. Use the pricing elements available to form logical steps in the pricing procedure.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Pricing Elements

Pricing elements are the building blocks of a pricing procedure. A new pricing procedure is always blank, and each added element forms a step in the pricing procedure. Use the pricing elements available to form logical steps in the pricing procedure.

- **[Implement Price Lists](https://help.salesforce.com/s/articleView?id=ind.implement_price_lists.htm&release=264.0.0&type=5)**  
    The price list entry defines the product price. Follow these steps to implement a Price List with standard Salesforce Pricing engine.
- **[Implement Attribute-Based Pricing](https://help.salesforce.com/s/articleView?id=ind.implement_attribute-based_pricing.htm&release=264.0.0&type=5)**  
    Attribute-based pricing gives you the flexibility to create a single product entity and attributes, and use a matrix to price each combination of attributes.
- **[Implement Volume-Based Pricing](https://help.salesforce.com/s/articleView?id=ind.implement_volume-based_pricing.htm&release=264.0.0&type=5)**  
    Calculates the product price based on the discounts configured for the quantities purchased. For example, create pricing rules for a product that’s eligible for a 25% discount for 100 or more products. And a customer orders 140 products.
- **[Implement Location-Based Pricing](https://help.salesforce.com/s/articleView?id=ind.implement_location-based_pricing.htm&release=264.0.0&type=5)**  
    Implement attribute-based pricing that evaluates a range of numeric values in an attribute or a field. Using this approach, you can override pricing for a product when, for example, the Quantity field on the line item exceeds a certain threshold or the numeric value of an attribute falls within a certain range.
- **[Implement Bundle Pricing Adjustments](https://help.salesforce.com/s/articleView?id=ind.implement_bundle_pricing_adjustments.htm&release=264.0.0&type=5)**  
    The Bundle-Based Price element determines the price of a product by applying discounts to a group of products sold together as a bundle.
- **[Implement Cart Pricing Aggregate and Bundle Pricing Rollup](https://help.salesforce.com/s/articleView?id=ind.implement_cart_pricing_aggregate_and_bundle_pricing_rollup.htm&release=264.0.0&type=5)**  
    The Aggregate Price element calculates the aggregate price of a group of products. You can define aggregation at multiple layers, and the pricing element calculates the total pricing at the configured levels. You can also override the pricing output of a variable by setting a new condition by using the Write Back condition.
- **[Implement Asset-Based Orders](https://help.salesforce.com/s/articleView?id=ind.implement_asset_based_orders.htm&release=264.0.0&type=5)**  
    Changing an asset to an order or a quote initiates a guided process that moves one or more assets between service locations.