---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9ca76eb7739db000b15918e3c3f4967adf309efc6f73410b9fcc6001d9aca8c
title: Configure Service Credentials for the Near Real-Time Connected App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_near_real_time_configure_service_credentials.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_near_real_time_configure_service_credentials.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25ec2adce1a9c7ce85a31bab5646c3e8a00e5042d39b7239e469ad44ba247857
description: After you install the B2C Commerce data kit and create a connected app, you configure service credentials for the app in Business Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Service Credentials for the Near Real-Time Connected App

After you install the B2C Commerce data kit and create a connected app, you configure service credentials for the app in Business Manager.

1. From Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Operations** | **Services** | **Credentials**.
2. Click **New**.
3. For **Name**, specify Data Cloud Connected App.
4. For **URL**, specify the Classic (not Lightning) instance URL for your Salesforce org. Don't include a trailing slash.
5. For **User** and **Password**, specify the consumer key and consumer secret of the connected app you created for near real-time segmentation.
    1. To obtain the app's consumer key and consumer secret, login to your Salesforce org.
    2. From **Setup**, in the Quick Find box, enter App, and select **App Manager**.
    3. Click **View** on your connected app.
    4. Click **Manage Consumer Details**.
    5. If prompted to verify your identity, enter the verification code sent to the indicated email address.
6. Click **Apply**.

#### See Also

- [Near Real-Time Customer Segmentation with Data 360](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_near_real_time_container.htm&release=264.0.0&type=5 "B2C Commerce storefronts can now leverage customer segments created in Data 360 on a near real-time basis, eliminating the need for batch activation. With up-to-date customer segments, your storefronts can provide timely, personalized, and targeted shopper experiences.")