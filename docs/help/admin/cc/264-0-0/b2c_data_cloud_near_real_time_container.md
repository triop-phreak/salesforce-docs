---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5c6ec0828bb66ce0ddffeb3cc32054063c3fd4e9101eb1f85c26ea70cddba4e
title: Near Real-Time Customer Segmentation with Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_near_real_time_container.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_near_real_time_container.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10b80b0a52a19736ee0e3dcaf124560d8e07b9c89e36c85bdedb08ad816b9904
description: B2C Commerce storefronts can now leverage customer segments created in Data 360 on a near real-time basis, eliminating the need for batch activation. With up-to-date customer segments, your storefronts can provide timely, personalized, and targeted shopper experiences.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Near Real-Time Customer Segmentation with Data 360

B2C Commerce storefronts can now leverage customer segments created in Data 360 on a near real-time basis, eliminating the need for batch activation. With up-to-date customer segments, your storefronts can provide timely, personalized, and targeted shopper experiences.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The topics in this section require the installation and use of the commerce-b2c-datakit data kit. The data kit provides a complete solution for near real-time segmentation: it uses the Web and Mobile Apps connector to ingest engagement events data into Data 360, and it provides pre-configured templates for segments and data graphs. The data kit also handles the data lake object (DLO) to data model object (DMO) mappings required for this flow. If you use other connectors for data ingestion (such as the Apache Iceberg connector), manually configure the DLO to DMO mappings. For information about the standard mappings, see [B2C Commerce Domain Data Mappings](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_domain_data_mappings.htm&release=264.0.0&type=5 "When ingesting B2C Commerce domain data using the Apache Iceberg connector, you must manually map these source objects to Data Model Objects (DMOs) in Data 360.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Near real-time segmentation is currently supported only in the default data space in Data 360. Install the data kit and create your data graph, segments, and related data model objects in the default data space.

- **[Create a Segment for Near Real-Time Segmentation](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_near_real_time_create_segment.htm&release=264.0.0&type=5)**  
    A segment groups B2C Commerce individuals for near real-time segmentation. Create a segment from the DataKit Segment template and set its publish schedule.
- **[Create a Data Graph for Near Real-Time Segmentation](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_near_real_time_create_data_graph.htm&release=264.0.0&type=5)**  
    A data graph assembles related B2C Commerce data into a single retrievable structure for near real-time segmentation. After you create a segment, create and build the data graph from the commerce-b2c-datakit.
- **[Create a Connected App for Near Real-Time Segmentation](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_near_real_time_create_connected_app.htm&release=264.0.0&type=5)**  
    After you install the B2C Commerce data kit, create a segment, and create a data graph, you create a connected app.
- **[Configure Service Credentials for the Near Real-Time Connected App](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_near_real_time_configure_service_credentials.htm&release=264.0.0&type=5)**  
    After you install the B2C Commerce data kit and create a connected app, you configure service credentials for the app in Business Manager.
- **[Configure the Near Real-Time Segmentation Feature](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_near_real_time_configure_feature.htm&release=264.0.0&type=5)**  
    After you install the data kit, create a segment, and create a data graph, configure the near real-time segmentation feature for a specific B2C Commerce site.
- **[Create a Customer Group for Near Real-Time Segmentation](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_near_real_time_create_customer_group.htm&release=264.0.0&type=5)**  
    After you configure the near real-time segmentation feature, create a customer group in B2C Commerce for each Data 360 segment you want to use.