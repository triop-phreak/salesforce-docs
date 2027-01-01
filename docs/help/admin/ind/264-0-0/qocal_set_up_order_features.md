---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63a61586d554c5384d2927918b8ab10e303aedad77b9090c1b96c10f2883baaa
title: Quote to Order Conversion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_set_up_order_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_order_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c47be9a53a6ea3d3606d44c518e083d9dfed729314d394d474098d344c0f867c
description: Convert quotes to orders to ensure pricing, product, and tax details transition into your fulfillment and billing workflows. One-click conversion or advanced quote-splitting helps your sales reps maintain data integrity across Revenue Cloud while segmenting orders based on specific business needs.
products:
  - Revenue Cloud
release: "264"
---
# Quote to Order Conversion

Convert quotes to orders to ensure pricing, product, and tax details transition into your fulfillment and billing workflows. One-click conversion or advanced quote-splitting helps your sales reps maintain data integrity across Revenue Cloud while segmenting orders based on specific business needs.

- **[Create an Order from a Quote](https://help.salesforce.com/s/articleView?id=ind.qocal_create_orders_from_a_quote.htm&release=264.0.0&type=5)**  
    Convert an accepted quote into an order with one click to synchronize product, quantity, pricing, and tax data. By using this process, the order record automatically inherits these details directly from the quote record.
- **[Availability of the Create Order Button](https://help.salesforce.com/s/articleView?id=ind.qocal_availability_of_the_create_order_button.htm&release=264.0.0&type=5)**  
    Diagnose and resolve issues when the Create Order button doesn't appear on a quote record, or create an order programmatically using the REST API.
- **[Considerations for Creating Multiple Orders from a Quote](https://help.salesforce.com/s/articleView?id=ind.qocal_split_quote_to_orders_important_considerations.htm&release=264.0.0&type=5)**  
    Familiarize yourself with these limitations and functional behaviors that use the Advanced Order Creation From Quote feature to create multiple orders from a single quote. This information helps you determine when to use the API versus the user interface and how the system handles pricing and bundled products during the split process.
- **[Split Quotes into Multiple Orders](https://help.salesforce.com/s/articleView?id=ind.qocal_split_quote_into_multiple_orders.htm&release=264.0.0&type=5)**  
    Unlock greater flexibility in your sales process by creating multiple, independent orders from a single quote. Segmenting a quote helps streamline downstream operations, such as fulfillment, billing, and invoicing. For example, create separate orders by using quote groups or quote line fields like shipping locations, recipients, or start dates.