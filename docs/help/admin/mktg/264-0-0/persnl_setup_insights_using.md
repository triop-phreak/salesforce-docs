---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32f08a1e41320632cb06e96737afa3d0cb3107c9820a05b975263edf29719351
title: Using Data 360 Insights with Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_insights_using.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_insights_using.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5937fc239e218bc3d5ba97d66dc417ae4ae1d1fc125b69989cf45f7a24692351
description: You can use any Data 360 insight type with Salesforce Personalization. After you configure the insight types, you add them to data graphs that Personalization uses when making decisions or filtering personalized recommendation content.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Using Data 360 Insights with Personalization

You can use any Data 360 insight type with Salesforce Personalization. After you configure the insight types, you add them to data graphs that Personalization uses when making decisions or filtering personalized recommendation content.

## Calculated Insights

Use a calculated insight to create metrics to better understand things like purchasing or browsing behavior.

When creating a calculated insight for Personalization, keep these considerations in mind.

- A calculated insight is near real time and best used when creating metrics associated with items or products, not for real-time Personalization applications.
- You can build a calculated insight using either SQL or the Visual Builder.
- In an Personalization item data graph, you can use a calculated insight as the source for creating rule-based recommendations.

## Real-Time Insights

Use real-time insights to build more complex personalization logic and for tracking things like cumulative website activity for individuals.

When creating a real-time insight, keep these considerations in mind.

- Use a real-time insight for events that require real-time consideration.
- You can build a real-time insight only on a real-time data graph.
- Before building a real-time insight, add all the dimensions and measures that you plan to use to the data graph.
- You can only build real-time insights using the Visual Builder. You can’t use SQL.

#### See Also

- [_Salesforce Help:_ Enhance Data with Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_insights.htm&language=en_US)
- [Using Data Graphs With Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_data_graphs_using.htm&release=264.0.0&type=5 "Salesforce Personalization requires the Data 360 profile data graph and item data graph. The profile data graph provides real-time data to determine personalization eligibility. The item data graph provides data to the Personalization recommenders that are used to generate recommendations.")