---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c568a5d2943817429c942167640399fe8d73b79f8c859905ea986c223917c5f0
title: Configure the Near Real-Time Segmentation Feature
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_near_real_time_configure_feature.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_near_real_time_configure_feature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c5bc94169f88589ca71df1f7dd2bf7ee70ce59bea55111468f97a4f6ff86cc5
description: After you install the data kit, create a segment, and create a data graph, configure the near real-time segmentation feature for a specific B2C Commerce site.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure the Near Real-Time Segmentation Feature

After you install the data kit, create a segment, and create a data graph, configure the near real-time segmentation feature for a specific B2C Commerce site.

1. In Business Manager click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Site Preferences** | **Salesforce Data Cloud**.
2. Select **Global Configurations** and specify your Data 360 tenant ID.
    1. To obtain the tenant ID in your Salesforce (Data 360) org, go to **Data Cloud Setup**.
    2. On the Data 360 Setup home page, copy the first part of the **Tenant Endpoint** (the part preceding `.c360a.salesforce.com`).
    3. Paste the tenant ID into the **Tenant ID** field .
3. Select **Feature Configurations** | **Data Cloud Near Real Time Segmentation**.
4. Under Segmentation in Near Real-Time, select **Enable Segmentation of Registered Customers in Near Real-Time**, or select **Enable Segmentation of Anonymous/Guest Customers in Near Real-Time**, or select both.
5. Specify the Data Graph API Name.
    
    Specify B2C\_Individual\_Data\_Graph, the name used by the data kit when you created the data graph.
6. Set Data Space Name to default.
7. Click **Apply**.

#### See Also

- [Near Real-Time Customer Segmentation with Data 360](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_near_real_time_container.htm&release=264.0.0&type=5 "B2C Commerce storefronts can now leverage customer segments created in Data 360 on a near real-time basis, eliminating the need for batch activation. With up-to-date customer segments, your storefronts can provide timely, personalized, and targeted shopper experiences.")