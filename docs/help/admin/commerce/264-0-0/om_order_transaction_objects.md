---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0194983e5524b88c43c8d574d40159704a1440d930e3b14566a2ff9215fe4642
title: Order Transaction Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_transaction_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_transaction_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5df5cd260dc67939c1dd5152f697875e8078199fc0db5bef333e8f73402db2fa
description: Learn about the Order Transaction objects and fields available for reporting in Order Management.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Transaction Objects

Learn about the Order Transaction objects and fields available for reporting in Order Management.

- **[Order Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_fields.htm&release=264.0.0&type=5)**  
    The Order object represents the original order or a change to an order, such as a return or cancellation. It’s associated with one order summary, which represents the current state of an order. The order record values don’t usually change. In Order Management, you usually interact with order summaries instead of orders.
- **[Order Adjustment Group Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_adjustment_group_fields.htm&release=264.0.0&type=5)**  
    The Order Adjustment Group object defines a related set of price adjustments to order products on one order. In Order Management, you usually interact with order adjustment group summaries instead of order adjustment groups.
- **[Order Delivery Group Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_delivery_group_fields.htm&release=264.0.0&type=5)**  
    The Order Delivery Group object defines a group of order products belonging to one order to be fulfilled using the same delivery method and delivered to the same recipient. In Order Management, you usually interact with order delivery group summaries instead of order delivery groups.
- **[Order Delivery Method Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_delivery_method_fields.htm&release=264.0.0&type=5)**  
    The Order Delivery Method object is used together with the Product object to represent a delivery method. The product record is added to an order to represent a charge for that delivery method.
- **[Order Product Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_product_fields.htm&release=264.0.0&type=5)**  
    The Order Product object represents an original product on an order. It can also represent a charge, such as a delivery charge. With an order product summary change, it can represent a change to a product on an order, such as a return or cancellation. In Order Management, you usually interact with order product summaries instead of order products.
- **[Order Product Adjustment Line Item Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_product_adjustment_line_item_fields.htm&release=264.0.0&type=5)**  
    The Order Product Adjustment Line Item object represents an adjustment to the price of an order product, usually a discount. In Order Management, you usually interact with order product adjustment summaries instead of order product adjustments.
- **[Order Product Tax Line Item Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_product_tax_line_item_fields.htm&release=264.0.0&type=5)**  
    The Order Product Tax Line Item object represents the tax on an order product. In Order Management, you usually interact with order product tax summaries instead of order product taxes.
- **[Sales Channel Fields](https://help.salesforce.com/s/articleView?id=commerce.om_sales_channel_fields.htm&release=264.0.0&type=5)**  
    The Sales Channel object represents an order source, such as a web storefront, physical store, marketplace, or mobile app. If you use Salesforce B2C Commerce, we recommend creating a sales channel record for each site in your B2C Commerce implementation.