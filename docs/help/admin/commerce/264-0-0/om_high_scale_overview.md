---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb3a6ee2c4b720ebcb845bd08215bfad190999803b3df38aff8928b86cafa37f
title: High-Scale Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_high_scale_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_high_scale_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffad11be6188b95f9fa96b738716d3936e567263964b1a179fcfd7c2ef848681
description: High-scale orders, supported on Hyperforce, can ingest orders from B2C Commerce and other order channels. High-scale orders use an internal data service called Zero Object Service (ZOS), which acts as a buffer for storefront order data and prevents Order Management processing from being overwhelmed. ZOS then sends the buffered data asynchronously to Order Management, which creates order summaries and processes the orders.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# High-Scale Orders

High-scale orders, supported on Hyperforce, can ingest orders from B2C Commerce and other order channels. High-scale orders use an internal data service called Zero Object Service (ZOS), which acts as a buffer for storefront order data and prevents Order Management processing from being overwhelmed. ZOS then sends the buffered data asynchronously to Order Management, which creates order summaries and processes the orders.

- **[Enable High-Scale Integration for Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_hi_scale.htm&release=264.0.0&type=5)**  
    Salesforce orgs use high-scale order ingestion (HSOI) to create order summaries. HSOI can handle 5,000 orders placed per minute and 2,500 orders processed per minute for approximately 50 locations. Each order can have up to 2,000 lines.
- **[Disable High-Scale Integration with B2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.om_deactivate_high_scale_orders.htm&release=264.0.0&type=5)**  
    Confirm that your org has a functioning Create Order Summary flow.
- **[High-Scale Orders and Deduplication](https://help.salesforce.com/s/articleView?id=commerce.om_high_scale_orders_and_deduplication.htm&release=264.0.0&type=5)**  
    High-Scale Orders uses the Pending Order Summaries REST API to create summaries from order summary graphs. Entities included in the request parameter aren't subject to deduplication rules.