---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09894e46e3ab5bcd0c1c2fe67f5e1853c69db204d51fecabfa4aeba52f223ae0
title: MDP Ecommerce Data Stream Type Entities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_stream_types_ecomm_entities.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_stream_types_ecomm_entities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 696b9353df596c5364c901e8b5562e91772bd0261cd35e708e2a3dbe7d6b217b
description: The ecommerce data stream type contains the entities Ecommerce Order, Clients, Campaigns, Order Item, and Products.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Ecommerce Data Stream Type Entities

The ecommerce data stream type contains the entities Ecommerce Order, Clients, Campaigns, Order Item, and Products.

![Diagram showing relationship of ecommerce entities](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_type_ecommerce.png)

**Ecommerce Order**—The main entity of the ecommerce data stream type. It covers a large amount of information regarding an ecommerce order. If the data doesn’t have an order key, default values are created for the separate orders based on the date that the data was uploaded.

Available dimensions:

- Order Key
- Order Name
- Order Channel Source
- Order Status
- Order Commerce Platform
- Order Delivery Type
- Order Created Date
- Order Closed Date
- Last Update Date
- Order City
- Order Country
- Order Currency
- Five custom attributes

Available measurements:

- Order Tax
- Order Shipping Cost
- Order Total Revenue (usually the sum of all \[Order Item Revenue\] with order level discounts, taxes, and shipping costs removed from the total.)
- Order Sub Revenue
- Order Total Discount
- Order Shipping Tax
- Order Shipping Discount
- Order Quantity Ordered
- Order Quantity Shipped
- Five custom measurements

**Product**—An overarching entity that exists across other data stream types in MDP. You can use it for connectivity across datasets outside of the ecommerce data stream type.

Available dimensions:

- Product Key
- Product Name
- Product Category
- Product Subcategory
- Product SKU
- Product Description
- Product Vendor
- Product Image
- Five custom attributes

Available measurements:

- Unit Price
- Unit Cost

**Order Items**—Revolves around the items within an order. It contains granular information regarding ecommerce order items.

Available dimensions:

- Currency
- Five custom attributes

Available measurements:

- Order Item Revenue — Maps the revenue brought by each order item, and includes the discounts on the order item level.
- Order Item Unit Cost
- Order Item Unit Price
- Order Item Tax
- Order Item Quantity Ordered
- Order Item Quantity Shipped
- Order Item Quantity Returned
- 10 custom measurements

**Campaign**—An entity that exists within multiple data stream types. You can use it to connect ecommerce data with advertising data across MDP. By default, campaign data isn’t connected to advertising data.

Available dimensions:

- Campaign Key
- Campaign Name

**Client**—Contains information regarding the customer who placed an ecommerce order. Personally identifiable information is properly secured.

Available dimensions:

- Client Key
- Client Name
- Client City
- Client Country
- Client Lead Source
- Client Status
- Client Title
- Client Address
- Client Phone
- Client Mobile
- Client Email
- 15 custom attributes