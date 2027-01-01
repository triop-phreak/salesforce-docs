---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40aac7eb088a73880f3e78a5212415e9cb8ee32fbc798e37bd859707952288ad
title: MDP Account Analytics API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_acclytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_acclytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18cfc79172778b814af7a2ff6d2218540ab4b3f8ba413e98fa4c5f7975d3e8c3
description: With the Marketing Cloud Intelligence Data Pipelines Account Analytics connector, you can monitor engagement, page views, audit changes, and entity creation logs. You can use this data to create customized views, add dynamic dashboards, and pull actionable reports. The connector includes logs for both unpublished and published pages.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Account Analytics API Connector

With the Marketing Cloud Intelligence Data Pipelines Account Analytics connector, you can monitor engagement, page views, audit changes, and entity creation logs. You can use this data to create customized views, add dynamic dashboards, and pull actionable reports. The connector includes logs for both unpublished and published pages.

To create an API data stream for MDP Account Analytics, you need access to the workspace that you’re requesting data for.

The MDP Account Analytics data stream type is Lite Connect, and data lagging is 1 day.

Users are account level entities. When selecting the user entity from the extended properties, you see data for all users in the account and not the specific workspace.

- **[MDP Create a Datorama Account Analytics Data Stream](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_acclytics_create.htm&release=264.0.0&type=5)**  
    To pull Datorama user activity and measure user engagement into MDP, create a Datorama Account Analytics data stream.