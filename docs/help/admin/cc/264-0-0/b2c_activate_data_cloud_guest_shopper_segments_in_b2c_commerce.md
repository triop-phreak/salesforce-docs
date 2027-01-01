---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 370df601e4769b76894ba35bca5297291d79fadc4033a3b72ea1531fbf4ce02b
title: Activate Data 360 Guest Shopper Segments in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_activate_data_cloud_guest_shopper_segments_in_b2c_commerce.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_activate_data_cloud_guest_shopper_segments_in_b2c_commerce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93e7daf903bf9368fb7a2b74d6c110cfd3562ad3d192029ec9b0c5ff08baecb2
description: Salesforce Data 360 segments are used to determine the target audience for promotions and used to determine the type of rewards provided to segment members. Use guest shopper segments created in Data 360 in your B2C Commerce guest shopper campaigns.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Activate Data 360 Guest Shopper Segments in B2C Commerce

Salesforce Data 360 segments are used to determine the target audience for promotions and used to determine the type of rewards provided to segment members. Use guest shopper segments created in Data 360 in your B2C Commerce guest shopper campaigns.

Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Customers** to access customer-related features in Business Manager.

Guest Shoppers are shoppers who visit your site without logging in or using a registered account. When a guest shopper places an order the order data is captured and shared with Data 360. Data 360 separates the order data into several data streams. The `SalesOrderCustomer_bjmp_prd` data stream holds the guest customer details. The `SalesOrderCustomer` data stream is updated one time per hour. Use the `SalesOrderCustomer` data stream to create guest shopper segments.

To create a guest shopper Data 360 segment, see [Create a Segment in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_segment.htm&type=5&language=en_US). Use the `SalesOrderCustomer` data stream for the data segment. Set a rule to identify customers in the `SalesOrderCustomer` data stream whose Anonymous flag is equal to true.