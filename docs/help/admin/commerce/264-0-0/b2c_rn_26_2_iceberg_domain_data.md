---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9df6521fdff8f758f7ea6e620267b1d49f61f971ea1eeccfbe0a776fba2b174b
title: Ingest B2C Commerce Domain Data into Data 360 Using Apache Iceberg
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_26_2_iceberg_domain_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_26_2_iceberg_domain_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7c6c399037094636e8d187c93a3b4974f8b95a044fd0c41e58a344ab644dcac
description: Use the Apache Iceberg File Federation connector to ingest B2C Commerce domain data—including products, orders, customer profiles, and custom attributes for products and customer profiles—into Data 360.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Ingest B2C Commerce Domain Data into Data 360 Using Apache Iceberg

Use the Apache Iceberg File Federation connector to ingest B2C Commerce domain data—including products, orders, customer profiles, and custom attributes for products and customer profiles—into Data 360.

**Where:** This change applies to B2C Commerce integrations with Data 360.

**Why:** The Apache Iceberg File Federation connector provides a unified way to bring all your B2C Commerce domain data into Data 360 for harmonization, insights, and personalization.

**How:** In Data Cloud Setup, create an Apache Iceberg File Federation connection and configure a data stream to ingest your B2C Commerce domain data. After creating the data stream, manually map the source objects to Data 360 data model objects (DMOs).

#### See Also

- [Ingest B2C Commerce Domain Data into Data 360](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_domain_data_container.htm&type=5&language=en_US)
- [Lakehouse Schema Entity Tables Reference](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_lakehouse_entity_tables.htm&type=5&language=en_US)