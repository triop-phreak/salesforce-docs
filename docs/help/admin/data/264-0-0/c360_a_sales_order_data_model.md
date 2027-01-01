---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 297ef38ec7bc86f7a5a8174ababe6bb3723683563d9e07430fc715119111f1e2
title: Sales Order Data Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_sales_order_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_sales_order_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5ab223b7a25c015aa2cb8b118c5cced70f8db33d711e9ca63e40ebfbd7e49ae
description: The Customer 360 Data Model sales order subject defines the future revenue or quantity for an opportunity by product family and rolls it up by territory, management (role), or hierarchy.
products:
  - Data 360
release: "264"
---
# Sales Order Data Object

The Customer 360 Data Model sales order subject defines the future revenue or quantity for an opportunity by product family and rolls it up by territory, management (role), or hierarchy.

The sales data model includes the individual, account, sales order, and opportunity data model objects.

![small sales order overview data model diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/DataCloud_SalesOrder_DataModel_082824_zh.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/sales-order.html).

These sales order subject objects are represented in Data 360.

  
| DMO | Description | Reference Doc Link |
| --- | --- | --- |
| Sales Order | A Data 360 DMO for current and pending sales orders. | [Sales Order DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdmo-dmo.html) |
| Sales Order Product | A Data 360 DMO for a specific product, such as a carton of milk, pallet of coffee, or mobile phone. | [Sales Order Product DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductdmo-dmo.html) |
| Sales Store | A Data 360 DMO for a retail establishment that sells items to the public. | [Sales Store DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesstoredmo-dmo.html) |
| Order Delivery Method | A Data 360 DMO for order and delivery methods for product or service fulfillment. | [Order Delivery Method DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-orderdeliverymethoddmo-dmo.html) |
| Opportunity | A Data 360 DMO for a deal or sale that is in progress. | [Opportunity DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.html) |
| Opportunity Product | A Data 360 DMO that connects an opportunity to a product and supports a many-to-many relationship. | [Opportunity Product DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunityproductdmo-dmo.html) |