---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e3cd39316d565d103f1c804857250f11dfe83a173a7657b6aeb524985aba7a6
title: Set Up Data Cloud Segment Verification for Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_setup_segment_ways.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_segment_ways.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2b27be5ec803012ba665fc45d1c2f52436faf3b4055fa763e95fd72f7121146
description: Specify the mechanism that APIs and automated processes use to check segment membership to identify eligible promotions. When you use APIs, such as the Eligible Promotions List API, they use the specified mechanism to identify the Data Cloud segments that the customer is a part of.
products:
  - Marketing
release: "264"
---
# Set Up Data Cloud Segment Verification for Promotions

Specify the mechanism that APIs and automated processes use to check segment membership to identify eligible promotions. When you use APIs, such as the Eligible Promotions List API, they use the specified mechanism to identify the Data Cloud segments that the customer is a part of.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management and Data Cloud</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_note.png)

Note You can select members from Data Cloud segments across multiple data spaces. For best results, select your promotion's target audience from segments found within one data space.

## Choose Segment Verification Mechanism

Here are the ways to setup segment verification:

- Query API for multiple data spaces
- Data graphs
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_important.png)
    
    Important You can use data graphs for segment verification only when your org has Loyalty Management. See [Create Data Graphs for Promotions Segment Verification](https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_setup_segment_data_graph.htm&language=en_US). However, we recommend that you use Query API for multiple data spaces.

## Requirements to Use Query API for Segment Verification

Complete the prerequisites required to use Data Cloud segments as promotion target audience. Using the Query API doesn’t require any additional configuration.

## Requirements to Use Data Graphs for Segment Verification

See [Create Data Graphs for Promotions Segment Verification](https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_setup_segment_data_graph.htm&language=en_US).