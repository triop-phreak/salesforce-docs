---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e2737e032887fc3ab823ed910c2158eca5b08b940a29ba849e3ab8323c0e462
title: Product Subject Area
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_product_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_product_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5691a0fb6250dc4997b96d014d11f93a7d8c20678c8045030c4de1c0895d8e23
description: The Customer 360 Data Model product subject area defines anything you plan to sell or any part of a product to track for service purposes.
products:
  - Data 360
release: "264"
---
# Product Subject Area

The Customer 360 Data Model product subject area defines anything you plan to sell or any part of a product to track for service purposes.

![small product overview data model diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/DataCloud_Product_DataModel_082824_zh.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/product.html).

The following objects from the Product subject area are represented in Data 360.

## Product

  
| DMO | Description | Reference Doc Link |
| --- | --- | --- |
| Brand | A Data 360 DMO for a product's brand, such as Northern Trail Outfitters. | [Brand DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-branddmo-dmo.html) |
| Goods Product | A Data 360 DMO for a specific product, such as a carton of milk or a set of towels. | [Goods Product DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goodsproductdmo-dmo.html) |

## Product Catalog

  
| DMO | Description | Reference Doc Link |
| --- | --- | --- |
| Product Catalog | A Data 360 DMO for a company’s inventory or merchandising catalog. | [Product Catalog DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productcatalogdmo-dmo.html) |
| Product Catalog Category | A Data 360 DMO for a product catalog category, such as shoes, trucks, or housewares. | [Product Catalog Category DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productcatalogcategorydmo-dmo.html) |
| Product Category | A Data 360 DMO for the types of products or services a company offers, such as shoes or services. | [Product Category DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productcategorydmo-dmo.html) |
| Product Category Product | A Data 360 DMO that identifies how products are assigned to categories. For example, Northern Trail Outfitters can use this DMO to assign a running shoe to both the Shoes and Running categories. | [Product Category Product DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productcategoryproductdmo-dmo.html) |