---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3bda8c660b60df63ab02ddd9e0887df3f3d77e06fed6cef559b83eefe163f78
title: B2C Commerce Order Bundle Data Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_order_bundle_data_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_order_bundle_data_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6765ee348a6913c77fae74c211d6dbce5034d304a588477baaecdab44af2b4ab
description: The B2C Commerce Order Bundle shows a sample of the key mappings organized by source objects. You can view all the mappings by reviewing your data streams after the bundle is deployed.
products:
  - Data 360
release: "264"
---
# B2C Commerce Order Bundle Data Mappings

The B2C Commerce Order Bundle shows a sample of the key mappings organized by source objects. You can view all the mappings by reviewing your data streams after the bundle is deployed.

When ingesting a bundle, these source objects are automatically mapped to DMOs. Find information about individual fields and specific relationships in the reference link related to that object.

  
| Source Object | Description | Mapping Reference |
| --- | --- | --- |
| Bundles Product | The Bundles Product object represents products that can be purchased as a group. Bundle products can contain independent inventory records for the bundle and the product that make up the bundle. | [Bundles Product Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_b2ccommerce_bundlesproduct.htm) |
| Customer Profile | The Customer Profile object represents customer profiles for registered customers. | [Customer Profile Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_b2ccommerce_customerprofile.htm) |
| Goods Product | The Goods Product object represents hard goods that can be purchased. | [Goods Product Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_b2ccommerce_goodproduct.htm) |
| Master Product | The Master Product object is a container for some types of products. Master products don’t have inventory records. | [Master Product Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_b2ccommerce_masterproduct.htm) |
| Product Catalog | The Product Catalog object represents categories and products used to organize merchandise. | [Product Catalog Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_b2ccommerce_productcatalog.htm) |
| Product Category | The Product Category object represents categories of products. | [Product Category Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_b2ccommerce_productcategory.htm) |
| Product Category Product | The Product Category Product object represents categories of products. | [Product Category Product Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_b2ccommerce_productcategoryproduct.htm) |
| Sales Order | The Sales Order object represents an order. | [Sales Order Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_b2ccommerce_salesorder.htm) |
| Sales Order Customer | The Sales Order Customer object represents a customer making an order.  | [Sales Order Customer Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_b2ccommerce_salesorder_customer.htm) |
| Sales Order Product | The Sales Order Product object represents an order. | [Sales Order Product Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_b2ccommerce_salesorder_product.htm) |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Where possible, we changed noninclusive terms to align with our company value of Equality. We retained noninclusive terms to document a third-party system, but we encourage the developer community to embrace more inclusive language. We can update the term when it’s no longer required for technical accuracy.