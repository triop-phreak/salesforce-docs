---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f06373c83f84af55b961d0ff84832348a6b4b35ce82d9ef12a7f6698076f9f17
title: Configure the Engagement Events Feature
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_configure_engagagement_events_feature.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_configure_engagagement_events_feature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f79dd4bb1cc994f3304d085e351a5441d855adf5e6d03d7f836385755ce64c2f
description: Enabling the engagement events feature tells a B2C Commerce site to send shopper interactions to Data Cloud. In Business Manager Site Preferences, supply your Data 360 tenant ID and AppSourceId, then select which event groups the storefront sends.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure the Engagement Events Feature

Enabling the engagement events feature tells a B2C Commerce site to send shopper interactions to Data Cloud. In Business Manager Site Preferences, supply your Data 360 tenant ID and AppSourceId, then select which event groups the storefront sends.

1. From Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Site Preferences** | **Salesforce Data Cloud**.
2. Select **Global Configurations** and specify your Data 360 tenant ID.
    1. To obtain the tenant ID in your Salesforce (Data 360) org, go to **Data Cloud Setup**.
    2. On the Data 360 Setup home page, copy the first part of the **Tenant Endpoint** (the part preceding `.c360a.salesforce.com`).
    3. Paste the tenant ID into the **Tenant ID** field .
3. Select **Feature Configurations** | **Data Cloud Engagement Events**.
4. Under Data 360 Engagement Events, select **Enable Data Cloud Engagement Data**.
5. Specify your Data 360 AppSourceId.
    1. To obtain the AppSourceId in your Salesforce (Data 360) org, go to **Data Cloud Setup** | **.**
    2. Find and select **Websites & Mobile Apps**.
    3. Click [the connector you created](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_configure_data_stream_and_connector.htm&release=264.0.0&type=5 "A data stream and its Website connector bring B2C Commerce engagement events into Data Cloud. Using the commerce-b2c-datakit, create the data stream, add a Website connector, and deploy it so a site can send events.") for B2C Commerce engagement events.
    4. In the Integration Guide section, copy the segment of the script path after `/c360a/` and before `/scripts/c360a.min.js` (for example, `b0236f5f-6892-4cd3-9efa-984e8b80a6b0`).
    5. Paste the AppSourceId into the **AppSourceId** field .
6. Select the engagement event groups that you want your B2C Commerce storefront to send to Data 360.
    
    If a shopper elects to disallow tracking, the system omits private information from the events sent to Data 360.
7. Click **Apply**.