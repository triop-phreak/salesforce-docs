---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15c2c93e8a2894e3e244b5199d25d25df666579fb5a1d129e035a8a90741eca7
title: Account Analytics API Connector in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_acclytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_acclytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8230d5cc8c5986624784db9ba12e849da3b102e6386590085f017f852a106114
description: With the Marketing Cloud Intelligence Account Analytics connector, you can monitor engagement, page views, audit changes, and entity creation logs. You can use this data to create customized views, add dynamic dashboards, and pull actionable reports. The connector includes logs for both unpublished and published pages.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Account Analytics API Connector in Marketing Cloud Intelligence

With the Marketing Cloud Intelligence Account Analytics connector, you can monitor engagement, page views, audit changes, and entity creation logs. You can use this data to create customized views, add dynamic dashboards, and pull actionable reports. The connector includes logs for both unpublished and published pages.

To create an API data stream for Marketing Cloud Intelligence Account Analytics, you need access to the workspace that you’re requesting data for.

The Marketing Cloud Intelligence Account Analytics data stream type is Lite Connect, and data lagging is 1 day.

Users are account level entities. When selecting the user entity from the extended properties, you see data for all users in the account and not the specific workspace.

- **[Create an Account Analytics Data Stream in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_acclytics_create.htm&release=264.0.0&type=5)**  
    To pull user activity and measure user engagement, create a Marketing Cloud Intelligence Account Analytics data stream.