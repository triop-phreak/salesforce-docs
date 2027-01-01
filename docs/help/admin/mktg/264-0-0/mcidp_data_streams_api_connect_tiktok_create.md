---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbde397cba450985f3f22cf1897d4c740144000a5abbf8437e6977bd97091c86
title: MDP Create a Tik Tok Ads Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_tiktok_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_tiktok_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51ba2b436984d3e00ae56a425e1804ffee85a124de0ab0c26b68a5fa177780c3
description: To create and manage ads on TikTok, create a TikTok data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Create a Tik Tok Ads Data Stream

To create and manage ads on TikTok, create a TikTok data stream.

To connect to TikTok ads, you need a valid username and password for TikTok Business.

1. On the **Import** tab, expand **Data Streams List**.
2. Click **Add New**.
3. Select **Tik Tok Ads**.
4. In the General section, select the account that you want to pull data for. To add a new data source authentication, click **Add New** and enter your TikTok credentials.
5. Set the time period for the initial data fetch. You can process data up to the past 180 days.
6. To retrieve in-app event stats, in Extended Properties, select **Get Conversion Data**.
    
    In in-app events, the type is mapped to the Conversion Tag Name field, and the value is mapped to the Total Conversions field. The connector pulls both unique and total in-app event metrics. Unique in-app events are mapped to the total conversion field. Values from the total in-app events remain unmapped, under the Total In-App event measurement, and the app\_install and real\_time\_app\_install metrics come up empty because they aren’t supported in TikTok.
    
    When you select **Get Conversion Data**, you can also select Get SKAN in-app event to retrieve data from SKAN in-app event metrics. The data is on the ad-group level.
7. To change the mapping, click **Mapping**. You can also access mapping by clicking **Map to Model** at the bottom of the Create New Stream page.
8. To define advanced settings for the data stream, at the bottom of the Create New Stream page, click **Advanced Settings**.
9. Click **Create**.
10. Quality check your data:
    
    - Create a report in the TikTok Ads platform for the selected date range.
    - Process the relevant data stream in MDP filtered to the same date range.
    - Create an identical report or pivot table in MDP with the same date range, dimensions, and measurements.
    - Compare and make sure that the measurement totals are aligned.