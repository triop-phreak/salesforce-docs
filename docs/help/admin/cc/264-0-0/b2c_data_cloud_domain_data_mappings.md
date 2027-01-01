---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa3363819846245810f2fadd76b6fc7291731da558226bff29e8233e015d2f1d
title: B2C Commerce Domain Data Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_domain_data_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_domain_data_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a571ae99bfaae046390a32f4e3f5e474d4ac3f723b78c7536fb8975a4460f28
description: When ingesting B2C Commerce domain data using the Apache Iceberg connector, you must manually map these source objects to Data Model Objects (DMOs) in Data 360.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce Domain Data Mappings

When ingesting B2C Commerce domain data using the Apache Iceberg connector, you must manually map these source objects to Data Model Objects (DMOs) in Data 360.

Unlike bundle-based ingestion, the Apache Iceberg connector doesn't automatically map source objects to DMOs. After you create a data stream for each source object, then configure the mappings manually in Data 360.

The following table lists the B2C Commerce source objects available for ingestion and provides links to mapping reference documentation for each object.

  
| Source Object | Description | Mapping Reference |
| --- | --- | --- |
| Bundles Product | Products that customers can purchase as a group. Bundle products can contain independent inventory records for the bundle and the products that make up the bundle. | [Bundles Product Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_b2ccommerce_bundlesproduct.htm) |
| Customer Profile | Customer profiles for registered customers. | [Customer Profile Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_b2ccommerce_customerprofile.htm) |
| Customer Profile Address | An address in the address book of a registered customer. | [Customer Profile Address Mapping](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_customer_profile_address_mapping.htm&release=264.0.0&type=5 "Map the B2C Commerce Customer Profile Address data lake object to the Contact Point Address data model object after you deploy the data stream.") |
| Goods Product | Hard goods that customers can purchase. | [Goods Product Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_b2ccommerce_goodproduct.htm) |
| Master Product | A container for some types of products. Master products don't have inventory records. | [Master Product Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_b2ccommerce_masterproduct.htm) |
| Product Catalog | Categories and products used to organize merchandise. | [Product Catalog Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_b2ccommerce_productcatalog.htm) |
| Product Category | Categories of products. | [Product Category Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_b2ccommerce_productcategory.htm) |
| Product Category Product | The association between products and their categories. | [Product Category Product Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_b2ccommerce_productcategoryproduct.htm) |
| Sales Order | An order placed by a customer. | [Sales Order Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_b2ccommerce_salesorder.htm) |
| Sales Order Customer | A customer making an order. | [Sales Order Customer Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_b2ccommerce_salesorder_customer.htm) |
| Sales Order Product | Products included in an order. | [Sales Order Product Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_b2ccommerce_salesorder_product.htm) |
| Custom Attributes | Custom attributes for products and customer profiles. Custom attribute tables contain rows that apply to their associated entities. Data Cloud doesn't support or ingest custom attributes with Image, HTML, or Password data types. | Map to custom DMOs based on your attribute definitions. |

- **[Customer Profile Address Mapping](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_customer_profile_address_mapping.htm&release=264.0.0&type=5)**  
    Map the B2C Commerce Customer Profile Address data lake object to the Contact Point Address data model object after you deploy the data stream.