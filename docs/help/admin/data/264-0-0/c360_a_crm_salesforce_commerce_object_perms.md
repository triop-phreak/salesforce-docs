---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ed7af49f13bf8775842be37173ee986d739c2034235a381296619c938c72b89
title: Salesforce Commerce Object Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crm_salesforce_commerce_object_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crm_salesforce_commerce_object_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23787a3d8937b41f88309b5a25cdb8007d4b45517c2f9e39f1bfc651e6c2358a
description: When you enable object and field permissions for Salesforce Commerce objects, object names can differ under the connector integration permission sets.
products:
  - Data 360
release: "264"
---
# Salesforce Commerce Object Permissions

When you enable object and field permissions for Salesforce Commerce objects, object names can differ under the connector integration permission sets.

The table maps the Salesforce Commerce objects to the object name for permission sets. For objects that depend on another object, you can set only field-level permissions. For example, the ReturnOrderProductAdjustment object depends on ReturnOrder.

Salesforce Commerce object names are linked to data source object mappings.

  
| Salesforce Commerce Object Name | Permission Object Name | Only Field-level Permissions |
| --- | --- | --- |
| Account | Accounts |   |
| Address | Addresses |   |
| ContactPointAddress | Contact Point Addresses |   |
| Coupon | Coupons |   |
| FulfillmentOrder | Fulfillment Orders |   |
| FulfillmentOrderProduct | Fulfillment Order Products | ![Yes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png) |
| FulfillmentOrderProductPriceAdjustment | Fulfillment Order Item Adjustments | ![Yes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png) |
| FulfillmentOrderProductTax | Fulfillment Order Item Taxes | ![Yes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png) |
| Location | Locations |   |
| OrderDeliveryMethod | Order Delivery Methods |   |
| PaymentMethod | Card Payment Methods |   |
| PriceBook2 | Price Books |   |
| PriceBookEntry | Price Book Entries | ![Yes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png) |
| ProcessException | Process Exceptions |   |
| Product | Products |   |
| ProductAttribute | Product Attributes | ![Yes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png) |
| ProductCatalog | Catalogs |   |
| ProductCategory | Categories |   |
| ProductCategoryProduct | Product Category Products |   |
| Promotion | Promotions |   |
| ReturnOrder | Return Order |   |
| ReturnOrderProductAdjustment | Return Order Item Adjustments | ![Yes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png) |
| ReturnOrderProductTax | Return Order Item Taxes | ![Yes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png) |
| ReturnOrderProduct | Return Order Line Items | ![Yes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png) |
| SalesChannel | Sales channels |   |
| SalesOrder | Order Summaries |   |
| SalesOrderChangeLog | Order Product Summary Changes | ![Yes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png) |
| SalesOrderDeliveryGroup | Order Delivery Group Summaries | ![Yes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png) |
| SalesOrderPaymentSummary | Order Payment Summaries | ![Yes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png) |
| SalesOrderPriceAdjustment | Order Product Adjustment Line Item Summaries | ![Yes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png) |
| SalesOrderProduct | Order Products | ![Yes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png) |
| SalesOrderProductPriceAdjustment | Order Product Adjustment Line Item Summaries | ![Yes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png) |
| SalesOrderProductTax | Order Product Tax Line Item Summaries | ![Yes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png) |
| WebStore | Stores |   |
| WebStoreProductCatalog | Store Catalogs |   |