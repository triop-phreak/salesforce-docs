---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7831da2af3ee3504878fb4e7e75b525574c1064ba6fe98211c4dc56ef34c862a
title: Salesforce Personalization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/overview.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a59d6c9c6470407368e8e950700b13c6abdb547cd0ba8f12eee1d863ed0c882c
products:
  - Salesforce Personalization
---
# Salesforce Personalization

Personalization is a Customer 360 application that works with Data Cloud to provide personalized experiences across Salesforce clouds. It uses product recommendations and goal-based and rule-based content targeting to deliver personalized recommendations or custom content to users.

## How Personalization Works

Personalization uses Data Cloud to isolate, organize, and prepare data for use as personalized content. Data Cloud data spaces provide logical partitions to organize the data for profile unification, calculated insights, and marketing.

A data space contains data graphs that use data model objects (DMOs) to build precalculated views of your data. Personalization uses these data graphs to more quickly and efficiently obtain and deliver personalized content to users or site visitors. Personalization uses its own DMOs when making decisions about which individuals are eligible to receive a personalization, and when determining what personalized content to provide.

Personalization is delivered in the following ways.

- A Customer 360 Personalization application that centralizes connected and personalized experiences across clouds.
- Personalization as a Service, providing real-time, Data Cloud-based, personalization functionality to Salesforce customers across channels.

![How Personalization Works](https://developer.salesforce.com/docs/media/persnl_basics_overview_works.png)

## Data Cloud and Personalization

To generate and present unique, personalized content experiences, Personalization uses Data Cloud profile and item data graphs, calculated insights, segments, and real-time behavioral data.

![Image showing the Data Cloud real-time high level data flow.](https://developer.salesforce.com/docs/media/einstein-personalization-data-cloud.png)

1. User interaction data is ingested using Salesforce Interactions SDK. Data is simultaneously ingested into two processing layers - the real-time layer for immediate processing, and the standard data layer for regular processing along with other ingested data.
2. Data Cloud identity resolution performs real-time matching to identify a user profile. If the user is unknown, a new profile is created.
3. The known or anonymous profile in the real-time data graph is updated with ingested engagement and profile event data.
4. Real-time insights and segments are calculated. The real-time profile data graph is updated with metrics and segmentation results.
5. When a personalization decision is required, Personalization.. calls the Data Cloud profile API to obtain the updated individual profile from the real-time profile data graph.

## See Also

- [_Salesforce Help_: Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_basics.htm)
- [_Salesforce Help_: Personalization and Data Cloud Setup](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup.htm)
- [_Salesforce Help_: About Salesforce Data Cloud](https://help.salesforce.com/s/articleView?id=sf.c360_a_data_cloud.htm)
- [_Salesforce Help_: Manage Data Spaces](https://help.salesforce.com/s/articleView?id=sf.c360_a_data_spaces.htm)
- [_Salesforce Help_: Data Graphs](https://help.salesforce.com/s/articleView?id=sf.c360_a_data_graphs.htm)
- [_Salesforce Help_: Create and Activate Segments](https://help.salesforce.com/s/articleView?id=sf.c360_a_segments.htm)
- [_Salesforce Help_: Enhance Data with Insights](https://help.salesforce.com/s/articleView?id=sf.c360_a_insights.htm)
