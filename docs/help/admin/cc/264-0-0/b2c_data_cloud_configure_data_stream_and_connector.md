---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f3e495521b67f7b21ac3233bf6c2ccd633357a85bf100678fbb2a305f7212d2
title: Configure the Data Stream and Connector for Engagement Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_configure_data_stream_and_connector.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_configure_data_stream_and_connector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7b256fc8fb725ee2398744c0f382064589077926650e8cd4abcc3179ec9cedc
description: A data stream and its Website connector bring B2C Commerce engagement events into Data Cloud. Using the commerce-b2c-datakit, create the data stream, add a Website connector, and deploy it so a site can send events.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure the Data Stream and Connector for Engagement Events

A data stream and its Website connector bring B2C Commerce engagement events into Data Cloud. Using the commerce-b2c-datakit, create the data stream, add a Website connector, and deploy it so a site can send events.

1. From the Data 360 app, select **Data Streams**, and click **New**.
2. Click **Installed Data Kits & Packages** and click **Next**.
3. In the Data Kits tab, click **commerce-b2c-datakit**.
4. Select the **commerce\_events** bundle, and click **Next**.
5. Click **New Connector**.
6. Specify a connector name, select **Website** as the Connector Type, and click **Save**.
7. Click **Next**.
8. Review your data streams and click **Next**.
9. Click **Deploy**.