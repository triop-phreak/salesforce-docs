---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 371eb46341bc668805c4061ca32d1bf2db3777a96cc82bb9469be369b1e4c23b
title: Fulfillment Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_fulfillment_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_fulfillment_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96ae64dd12b6ad9911097be90490a3f373a6af899f560c041790e40854a3858a
description: Learn about the Fulfillment Order objects and fields available for reporting in Order Management.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Fulfillment Objects

Learn about the Fulfillment Order objects and fields available for reporting in Order Management.

- **[Fulfillment Order Fields](https://help.salesforce.com/s/articleView?id=commerce.om_fulfillment_order_fields.htm&release=264.0.0&type=5)**  
    The Fulfillment Order object represents a group of products and delivery charges on a single order that have the same fulfillment location, delivery method, and recipient. The products can be included in one shipment or split into multiple shipments. A fulfillment order is associated with one order summary.
- **[Fulfillment Order Product Fields](https://help.salesforce.com/s/articleView?id=commerce.om_fulfillment_order_product_fields.htm&release=264.0.0&type=5)**  
    The Fulfillment Order Product object represents a product or delivery charge associated with a fulfillment order. It’s associated with one order product summary.
- **[Fulfillment Order Product Adjustment Fields](https://help.salesforce.com/s/articleView?id=commerce.om_fulfillment_order_product_adjustment_fields.htm&release=264.0.0&type=5)**  
    The Fulfillment Order Product Adjustment object represents a price adjustment on a fulfillment order product, usually a discount. It’s associated with an order product adjustment summary.
- **[Fulfillment Order Product Tax Fields](https://help.salesforce.com/s/articleView?id=commerce.om_fulfillment_order_product_tax_fields.htm&release=264.0.0&type=5)**  
    The Fulfillment Order Product Tax object represents the tax on a fulfillment order product or fulfillment order product adjustment. It’s associated with an order product tax summary.