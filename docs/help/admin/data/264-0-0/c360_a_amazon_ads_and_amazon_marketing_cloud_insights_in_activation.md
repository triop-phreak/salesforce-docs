---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 659e476d11d24817fda33dd41701518c9a83a938acceaa51c85248a22f2344de
title: Amazon Ads and Amazon Marketing Cloud Insights in Activation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_amazon_ads_and_amazon_marketing_cloud_insights_in_activation.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_amazon_ads_and_amazon_marketing_cloud_insights_in_activation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ebf2fafd13a052f223c7350a7c0f33be18aa56173147bd15ad054ce87b5b6e7
description: Delve into your customers’ unique characteristics, interests, and behaviors with Amazon Marketing Cloud (AMC) audience insights reporting. When you activate a segment to Amazon Ads AMC, an audience report is generated. The report provides demographic insights on customers who are actively researching products and their affinity groups based on lifestyle, long-term buying habits, and interests.
products:
  - Data 360
release: "264"
---
# Amazon Ads and Amazon Marketing Cloud Insights in Activation

Delve into your customers’ unique characteristics, interests, and behaviors with Amazon Marketing Cloud (AMC) audience insights reporting. When you activate a segment to Amazon Ads AMC, an audience report is generated. The report provides demographic insights on customers who are actively researching products and their affinity groups based on lifestyle, long-term buying habits, and interests.

## Report

The report generates scores by comparing targeted users within the segment—the Advertiser Audience—with the broader targeted user population. The scores represent the likelihood of the Advertiser Audience members being part of a specific demographic or behavioral category.  The breadth and depth of insights can change based on the unique user impression reach of recent ad campaigns.  The more people who see your ads the more insights you get, and the more statistically significant they become.

Users must have been exposed to at least 1 ad on Amazon to be included when calculating the population distributions (which are the inputs to the propensity score).  For example,  If I've served an ad to 10M unique users in the last 90, then 10M profiles will be available for me to use when running the report.