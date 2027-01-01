---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f4840818716209cd9d5e326593fddadb350ebee8fefb0439b962516e8b99f33
title: MDP Create a Datorama Account Analytics Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_acclytics_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_acclytics_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccf929ea61eb440c2b4303062c9229e9e5da66e8f50938e682144eae72e9b944
description: To pull Datorama user activity and measure user engagement into MDP, create a Datorama Account Analytics data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Create a Datorama Account Analytics Data Stream

To pull Datorama user activity and measure user engagement into MDP, create a Datorama Account Analytics data stream.

To create an API data stream for Datorama Account Analytics, you need access to the workspace that you’re requesting data for.

1. On the **Import** tab, expand **Data Streams List**.
2. Click **Add New**.
3. Select **Datorama Account Analytics**.
4. In the General section, select the account and workspaces from the dropdown.
5. Set the time period for the initial data fetch. You can process data up to the past 180 days.
6. In Extended Properties, select the entities that you want to audit from the dropdown.
7. To change the mapping, click **Mapping**. You can also access mapping by selecting **Map to Model** at the bottom of the Create New Stream page.
8. To define advanced settings for the data stream, at the bottom of the Create New Stream page, click **Advanced Settings**.
9. Click **Create**.
10. Quality check your data. Compare the data pulled from the connector to the data in Datorama Account Analytics.