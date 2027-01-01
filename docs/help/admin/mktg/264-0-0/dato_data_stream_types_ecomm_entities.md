---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03eabf2893abece44c91f5da705536ff443ba11a3f311837dc986b2932634b36
title: Ecommerce Data Stream Type Entities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_stream_types_ecomm_entities.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_ecomm_entities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad9fee88b7835176e9e652d0e31f9230c65df21ba8ab3cfb3f3fe8037932cf30
description: The ecommerce data stream type contains the entities Ecommerce Order, Clients, Campaigns, Order Item, and Products as well as Web Analytics entities.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Ecommerce Data Stream Type Entities

The ecommerce data stream type contains the entities Ecommerce Order, Clients, Campaigns, Order Item, and Products as well as Web Analytics entities.

![Diagram showing relationship of ecommerce entities](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_type_ecommerce.png)

## Ecommerce Order

The main entity of the ecommerce data stream type. It covers a large amount of information regarding an ecommerce order. If the data doesn’t have an order key, default values are created for the separate orders based on the date that the data was uploaded.

Available dimensions:

- Ecommerce Order Key
- Ecommerce Order Name
- Ecommerce Order Channel Source
- Ecommerce Order Status
- Ecommerce Order Commerce Platform
- Ecommerce Order Delivery Type
- Ecommerce Order Created Date
- Ecommerce Order Closed Date
- Ecommerce Last Update Date
- Ecommerce Order City
- Ecommerce Order Country
- Ecommerce Brand Name
- Five custom attributes

Available measurements:

- Ecommerce Order Tax
- Ecommerce Order Shipping Cost
- Ecommerce Order Total Revenue (usually the sum of all \[Order Item Revenue\] with order level discounts, taxes, and shipping costs removed from the total.)
- Ecommerce Order Sub Revenue
- Ecommerce Order Total Discount
- Ecommerce Order Total Discount Tax
- Ecommerce Order Shipping Tax
- Ecommerce Order Shipping Discount
- Ecommerce Order Quantity Ordered
- Ecommerce Order Quantity Shipped
- Five custom measurements

## Product

An overarching entity that exists across other data stream types in Marketing Cloud Intelligence. You can use it for connectivity across datasets outside of the ecommerce data stream type.

Available dimensions:

- Product Key
- Product Name
- Product Category
- Product Subcategory
- Product SKU
- Product Description
- Product Vendor
- Product Image
- Product Brand Name
- Ten custom attributes

Available measurements:

- Unit Price
- Unit Cost

## Order Items

Revolves around the items within an order. It contains granular information regarding ecommerce order items.

Available dimensions:

- Currency
- Ten custom attributes

Available measurements:

- Order Item Revenue — Maps the revenue brought by each order item, and includes the discounts on the order item level.
- Order Item Unit Cost
- Order Item Unit Price
- Order Item Tax
- Order Item Quantity Ordered
- Order Item Quantity Shipped
- Order Item Quantity Returned
- 10 custom measurements

## Campaign

An entity that exists within multiple data stream types. You can use it to connect ecommerce data with advertising data across Marketing Cloud Intelligence. By default, campaign data isn’t connected to advertising data.

Available dimensions:

- Campaign Key
- Campaign Name

## Client

Contains information regarding the customer who placed an ecommerce order. Personally identifiable information is properly secured.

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

## Web Analytics

Contains information regarding the web analytics site. This is a main entity and relates to the [Web Analytics data stream type](https://help.salesforce.com/s/articleView?id=mktg.dato_data_model.htm&release=264.0.0&type=5). It contains the following entities: Web Analytics Site, Web Analytics Site Source, Campaign, Media Buy, Site, Creative and Device.

Available dimensions:

- Web Analytics Site Key
- Web Analytics Site
- Web Analytics Site URL
- Web Analytics Site Source Key
- Web Analytics Site Source
- Web Analytics Site Medium
- Web Analytics Site Campaign