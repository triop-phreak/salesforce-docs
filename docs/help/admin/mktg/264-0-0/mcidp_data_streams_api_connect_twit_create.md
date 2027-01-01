---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aec936c56550b36331c32c0cd5abef36db0720545780dd68dfeb9930c34a3359
title: MDP Create a Twitter Social Engagement Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_twit_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_twit_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 300be7c6d101cace3b1497869ee32a7ff8d0bdde812ec81fd56e905508ac6a12
description: Create a Twitter Social Engagement data stream to pull organic data from your Twitter accounts.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Create a Twitter Social Engagement Data Stream

Create a Twitter Social Engagement data stream to pull organic data from your Twitter accounts.

To create a Twitter Social Engagement connector, you need:

- A valid username and password for the Twitter account that you want to pull data for.
- The authenticated user must be the owner of the tweets. This API allows you to pull historical data for private metrics only for tweets that the authenticated user owns.

1. On the **Import** tab, expand **Data Streams List**.
2. Click **Add New**.
3. Select the **Twitter Social Engagement** connector.
4. In the General section, select the account that you want to pull data for. To add a new data source authentication, click **Add New** and enter your Twitter Social Engagement credentials.
5. Set the time period for the initial data fetch. You can process data up to the past 180 days.
6. To filter tweets by date, in the Extended Properties, select **Filter tweets by creation date**. The API call then eliminates redundant calls. For example, engagement on an old tweet doesn’t show up if it doesn’t match the creation date that you selected.
7. To change the mapping, click **Mapping**. You can also access mapping by clicking **Map to Model** at the bottom of the Create New Stream page.
8. To define advanced settings, at the bottom of the screen, click **Advanced Settings**.
9. Click **Create**.
10. Quality check your data.
    
    - Create a report in Twitter Analytics for the selected date range.
    - Process the relevant data stream in MDP for the same date range.
    - Create an identical report or pivot table in MDP with the same date range, dimensions, and measurements.
    - Compare and make sure that the measurement totals are aligned.