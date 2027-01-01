---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4430d3836b9d1010114415084873bc5d9d44d420b1f40dc90dd279eb84d994a9
title: Configure the Export of Registered Shopper Profiles into Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_configure_shopper_profiles_feature.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_configure_shopper_profiles_feature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd8fbf1bf793b885d782006a6f8e503438c4ec9e251f84e2cc35f79aad85c0b0
description: Export registered B2C Commerce shopper profiles for specific sites and profiles modified after a certain date. The exported profiles are then ingested into Data 360 using the Apache Iceberg connector. A job that performs the ingestion runs once a day. Shopper profiles are visible in Data 360 about an hour after the job completes.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure the Export of Registered Shopper Profiles into Data 360

Export registered B2C Commerce shopper profiles for specific sites and profiles modified after a certain date. The exported profiles are then ingested into Data 360 using the Apache Iceberg connector. A job that performs the ingestion runs once a day. Shopper profiles are visible in Data 360 about an hour after the job completes.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Site Preferences** | **Salesforce Data Cloud**.
2. Select **Global Configurations** and specify your Data 360 tenant ID.
    1. To obtain the tenant ID in your Salesforce (Data 360) org, go to **Data Cloud Setup**.
    2. On the Data 360 Setup home page, copy the first part of the **Tenant Endpoint** (the part preceding `.c360a.salesforce.com`).
    3. Paste the tenant ID into the **Tenant ID** field .
3. Under Registered Shopper Profiles Ingestion, select **Enable Ingestion of Registered Shopper Profiles into Data Cloud**.
4. In the **Registered Shopper Profile Last Modified Date** field, enter a date in mm/dd/yyyy format.
    
    B2C Commerce exports only shopper profiles created after this date for ingestion into Data 360.
5. Click **Apply**.

#### See Also

- [B2C Commerce Domain Data Mappings](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_domain_data_mappings.htm&release=264.0.0&type=5 "When ingesting B2C Commerce domain data using the Apache Iceberg connector, you must manually map these source objects to Data Model Objects (DMOs) in Data 360.")
- [B2C Commerce: Customer Profile Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_b2ccommerce_customerprofile.htm)