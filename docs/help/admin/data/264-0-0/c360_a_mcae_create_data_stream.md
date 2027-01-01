---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5d8412d23968f74b3e263b9751280abb1c27948b8f6ecb8b5ac03fea9cc8b29
title: Create a Marketing Cloud Account Engagement Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_mcae_create_data_stream.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_mcae_create_data_stream.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1644218315327cc77ecbd135fd1021f5eebe0c3d637adf92f25dfc36ba7aca5f
description: To begin the flow of data, create a data stream and then configure the connector in Marketing Cloud Account Engagement.
products:
  - Data 360
release: "264"
---
# Create a Marketing Cloud Account Engagement Data Stream

To begin the flow of data, create a data stream and then configure the connector in Marketing Cloud Account Engagement.

Before you start, [connect Account Engagement to Data Cloud](https://help.salesforce.com/articleView?id=mktg.mcae_data_cloud_add_business_units.htm&language=en_US).

1. In Data 360, go to the Data Streams tab and click **New**.
2. Select the Account Engagement data source, and click **Next**.
3. Select a business unit.
4. Select the type of data that you want to ingest.
5. Click **Deploy**.
6. In Marketing Cloud Account Engagement, configure the Data Cloud connector. To learn more, see [Configure the Data Cloud Connector in Account Engagement](https://help.salesforce.com/articleView?id=mktg.mcae_data_cloud_configure_connector.htm&language=en_US).

#### See Also

- [_Salesforce Help_: Using Account Engagement Data with Data 360](https://help.salesforce.com/s/articleView?id=mktg.mcae_data_cloud_use_cases.htm&type=5&language=en_US)
- [_Salesforce Developer_: Email Activity Mappings to Data 360](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_mcae_email_activity.htm)