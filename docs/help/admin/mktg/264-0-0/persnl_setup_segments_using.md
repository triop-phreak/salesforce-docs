---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a2d352224a01a4797aa5a880795a8d69410730fe14c80a8a40d0e0af16e4a2e
title: Using Segmentation with Salesforce Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_segments_using.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_segments_using.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8bafe63771892a66b66a8b87838fe65842dcaa5065b8fda9cd12d5ddadfd67d
description: Segmentation breaks down your data into segments to help you understand, target, and analyze your website and app users. You can create different types of segments to work with Salesforce Personalization.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Using Segmentation with Salesforce Personalization

Segmentation breaks down your data into segments to help you understand, target, and analyze your website and app users. You can create different types of segments to work with Salesforce Personalization. 

When creating segments for use with Personalization, keep these considerations in mind.

- You can configure standard segments or real-time segments. The type of segment that you create and apply to a data graph depends on the data that you’re using the segment for. For example, here are two kinds of segments.
    - Real-time segment on product engagement—Create a real-time segment based on product engagement, where website visitors who view certain products are added to the segment and evaluated in real time to provide personalized content.
    - Batch segment on product affinity—Create a standard segment based on product style or color affinity.
- When creating a segment, use the same data space and data graph that you created for use with Personalization.
- To make a real-time segment available in your data graph, add the segment ID and timestamp fields from the segment membership DMO to your real-time profile data graph.
- Real-time segmentation doesn’t run if an Account object and an Individual object are included in the same source data graph.

#### See Also

- [_Salesforce Help:_ Create and Activate Segments](https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&language=en_US)
- [Using Data Graphs With Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_data_graphs_using.htm&release=264.0.0&type=5 "Salesforce Personalization requires the Data 360 profile data graph and item data graph. The profile data graph provides real-time data to determine personalization eligibility. The item data graph provides data to the Personalization recommenders that are used to generate recommendations.")