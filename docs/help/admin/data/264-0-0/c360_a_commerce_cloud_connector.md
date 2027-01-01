---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a5a1fe0ab09d6f0937574d2b7695d28eee5fb660b6a1839cf70503a1e165ecd
title: B2C Commerce Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_commerce_cloud_connector.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_commerce_cloud_connector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0502767306397026ee6cbb807a8fe3f22b56e67764c855044a95475c853fa6b
description: Connect your B2C Commerce instance to a production site and create a B2C Commerce data stream. The data stream ingests all data from active production sites, both protected or unprotected. This connector is for production sites only. You can’t set up a B2C Commerce connector to test, sandbox, or non-live production site.
products:
  - Data 360
release: "264"
---
# B2C Commerce Connector

Connect your B2C Commerce instance to a production site and create a B2C Commerce data stream. The data stream ingests all data from active production sites, both protected or unprotected. This connector is for production sites only. You can’t set up a B2C Commerce connector to test, sandbox, or non-live production site.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important This connector is no longer recommended. For the latest B2C Commerce connector options, see [Data 360 Connectors for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_datacloud_connectors.htm&type=5&language=en_US).

The B2C Commerce Order Bundle deploys mappings to Contact Point type data model objects (DMOs). Identity resolution uses the DMOs to link multiple records to combine them into a unified customer profile.

In B2C Commerce, you can create custom attributes with the same name that are case-sensitive, for example, Sustainability and sustainability. However, Data 360 doesn’t support case-sensitive field names and converts all field labels to lowercase, which can introduce a conflict. If you have case-sensitive custom product attribute names, modify the field names in B2C Commerce before ingesting this data into Data 360 to avoid any data conflicts.

## Reserved Field Names

The following standard field names are reserved, and can’t be used as B2C Commerce custom attributes when imported into Data Cloud. If custom attributes using reserved field names are encountered, this can cause inaccurate data to be ingested into Data Cloud, and require transforming the data for that field by, for example, creating a formula field.

- version
- productId
- tenantId
- masterProductId
- simpleProduct
- optionProduct
- mastered
- bundledProduct
- name
- shortDescription
- longDescription
- minOrderQuantityValue
- minOrderQuantityUnit
- stepQuantityValue
- stepQuantityUnit
- unit
- unitQuantityValue
- unitQuantityUnit
- unitMeasure
- taxClassID
- sku
- manufacturerName
- manufacturerSKU
- brand
- upc
- ean
- validFrom
- validTo
- createdDate
- modifiedDate

When you first establish a connection between B2C Commerce and Data 360, the B2C Commerce Connector ingests the last 30 days of historical data. For example, if you establish a connection on May 1, the B2C Commerce Connector ingests historical data from April 2 to May 1. From this point forward, the B2C Commerce Connector continues to ingest data.

The B2C Commerce Order Bundle also deploys these data streams:

- Product Option
- Product Product Option
- Product Option Value
- Sales Order Product Option Value

If you use these objects within your B2C Commerce instance, map them to custom data model objects in Data 360 and configure the appropriate data model relationships.

- **[Set Up a B2C Commerce Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_connect_commerce_cloud_instance.htm&release=264.0.0&type=5)**  
    After you create your Data 360 instance, you can set up a B2C Commerce Connection. Then you can control the scope of data ingestion from B2C Commerce. The B2C Commerce connector only supports connections to production instances of B2C Commerce.
- **[B2C Commerce Order Bundle Data Mappings](https://help.salesforce.com/s/articleView?id=data.c360_a_order_bundle_data_mappings.htm&release=264.0.0&type=5)**  
    The B2C Commerce Order Bundle shows a sample of the key mappings organized by source objects. You can view all the mappings by reviewing your data streams after the bundle is deployed.
- **[Create a B2C Commerce Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_create_commerce_cloud_starter_bundle.htm&release=264.0.0&type=5)**  
    The only way to create and map B2C Commerce data streams is to create a data bundle called B2C Commerce Order Bundle. This data bundle includes specific entities, some of which support custom field attributes for mapping to a data model object (DMO), and it doesn't allow for individual data stream deployment. This deployment requires you to be a Data 360 admin.
- **[Required Field Mappings to Activate to B2C Commerce](https://help.salesforce.com/s/articleView?id=data.c360_a_req_commerce_cloud_connector_activation_data_field_mappings.htm&release=264.0.0&type=5)**  
    When activating a segment to B2C Commerce, certain data field mappings are required for B2C Commerce and non-B2C Commerce data sources.

#### See Also

- [_Salesforce Help_: Set Up a B2C Commerce Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_connect_commerce_cloud_instance.htm&release=264.0.0&type=5 "After you create your Data 360 instance, you can set up a B2C Commerce Connection. Then you can control the scope of data ingestion from B2C Commerce. The B2C Commerce connector only supports connections to production instances of B2C Commerce.")