---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3be17f7a1c36a98b0d547ce06e36d76e1959191c92ea449229f5d86dae71242
title: Create a Data Graph for Near Real-Time Segmentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_near_real_time_create_data_graph.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_near_real_time_create_data_graph.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3879284874494420c69a51286ea9252f98a57a73df3d3115636942a5f8fd1e8
description: A data graph assembles related B2C Commerce data into a single retrievable structure for near real-time segmentation. After you create a segment, create and build the data graph from the commerce-b2c-datakit.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Data Graph for Near Real-Time Segmentation

A data graph assembles related B2C Commerce data into a single retrievable structure for near real-time segmentation. After you create a segment, create and build the data graph from the commerce-b2c-datakit.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Before you perform the following steps, first [install the data kit](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_install_the_data_kit.htm&release=264.0.0&type=5 "The data kit makes it easy to define a data stream in Data 360 from B2C Commerce. It also makes it easy to configure a connector with the correct schema and mappings.").

1. From the Data 360 app, select **More** | **Data Graphs**, and click **New**.
2. Select **Use a Data Kit**, and click **Next**.
3. Select **commerce-b2c-datakit**.
4. Select **B2C Individual Data Graph**, and click **Next**.
5. Accept the field values and click **Next**.
6. Click **Save and Build**.
7. Accept the refresh interval, and click **Save and Build**.

#### See Also

- [Near Real-Time Customer Segmentation with Data 360](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_near_real_time_container.htm&release=264.0.0&type=5 "B2C Commerce storefronts can now leverage customer segments created in Data 360 on a near real-time basis, eliminating the need for batch activation. With up-to-date customer segments, your storefronts can provide timely, personalized, and targeted shopper experiences.")