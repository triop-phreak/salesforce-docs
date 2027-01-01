---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a392c5aadb753801c805d0dd790bdf13dba8af9f3782cf3c4eb91950ccc41bbd
title: Ingesting B2C Commerce Domain Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_domain_data_container.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_domain_data_container.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc57433d91da2dbdd526dd69f9f62ac4de518c7486103cec82de61cdbaa823a6
description: Ingest domain data from B2C Commerce—including products, sales orders, customer profiles, and custom attributes for products and customer profiles—into Data 360 using the Apache Iceberg connector.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Ingesting B2C Commerce Domain Data

Ingest domain data from B2C Commerce—including products, sales orders, customer profiles, and custom attributes for products and customer profiles—into Data 360 using the Apache Iceberg connector.

- **[Ingest B2C Commerce Domain Data Using the Apache Iceberg Connector](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_iceberg_domain_data.htm&release=264.0.0&type=5)**  
    Set up the Apache Iceberg File Federation connection to ingest B2C Commerce domain data—including products, orders, customer profiles, and custom attributes for products and customer profiles—into Data 360.
- **[Configure the Export of Registered Shopper Profiles into Data 360](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_configure_shopper_profiles_feature.htm&release=264.0.0&type=5)**  
    Export registered B2C Commerce shopper profiles for specific sites and profiles modified after a certain date. The exported profiles are then ingested into Data 360 using the Apache Iceberg connector. A job that performs the ingestion runs once a day. Shopper profiles are visible in Data 360 about an hour after the job completes.