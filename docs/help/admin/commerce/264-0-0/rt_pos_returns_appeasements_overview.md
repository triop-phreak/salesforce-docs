---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72950e6ef61a3a07048c54cc83d1af52c56a51ed21385d285eb302813ace87b9
title: Configuring Appeasements on the POS App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_returns_appeasements_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_appeasements_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20dfe49a740b3b85bbae08efebdf2d67d336b52550e0b57c2231c107d440a7c5
description: Store associates can provide a partial refund to provide appeasement to the customer at the item or order-level (for any reason, for example such as a price match, delayed shipment, damaged item, poor customer experience, or overcharge). If appeasements are enabled and configured in Point of Sale CMS, associates can modify an order via Order History on the POS app and start the appeasement flow.
products:
  - Commerce
release: "264"
---
# Configuring Appeasements on the POS App

Store associates can provide a partial refund to provide appeasement to the customer at the item or order-level (for any reason, for example such as a price match, delayed shipment, damaged item, poor customer experience, or overcharge). If appeasements are enabled and configured in Point of Sale CMS, associates can modify an order via Order History on the POS app and start the appeasement flow.

- **[Configure Appeasements in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_appeasements_config.htm&release=264.0.0&type=5)**  
    Use appeasements in the POS App to modify customer orders and receive price adjustments within a set time frame. Associates can efficiently process changes with approval policies and reason codes configured in the CMS, enhancing both customer satisfaction and operational efficiency.
- **[Appeasement POS App Flow](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_appeasements_pos_flow.htm&release=264.0.0&type=5)**  
    Post-sale appeasements allow store associates to modify existing orders and apply discounts, ensuring customer satisfaction. Associates can search for orders and, if appeasement is enabled, apply item or order-level discounts within the defined policy. Price overrides are managed with authorization and reason codes, with the POS app reflecting the changes in the cart total and order history, and retain the original discount for cumulative adjustments.
- **[POS App Appeasements Reporting and Known Issues](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_appeasements_reporting.htm&release=264.0.0&type=5)**  
    Understand the different reporting aspects across the Point of Sale Electornic Journal, Transaction Logs, and Successful Orders for post-sale appeasements.