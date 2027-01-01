---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f8c9867aed2c2d9b5bb392c6bc89e8cbb5ff07035eeef48f1ef40ad53a837d3
title: Search Ads 360 API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_search_ads360.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_search_ads360.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1f0fe3a6be4ff34ba640ad6f3cdfb892f38fc3fc28c4d96b34acff71cf06495
description: Search Ads 360
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Search Ads 360 API Connector

Search Ads 360

- **Channel**: Search
- **Data Lagging**: 1 Day

## Prerequisites

Since Search Ads 360 derives its permissions from Google Campaign Manager, be sure to enable Search Data.

## Extended Properties

- Checkboxes – Enables you to upload further attributes according to your Search Ads 360 account definitions:
    - 'Get device breakdown’- This option is checked by default, and pulls an additional Dimension- ‘devicesegment’, which is mapped to ‘Device Category’
    - ‘Get Conversions Data’- This option adds the Conversion bucket to the Data Stream, which contains the following Dimensions and Measurements:
        - Conversion Tag Category (‘foodlightgroup’)
        - Conversion Tag Key (‘foodlightactivityid’)
        - Conversion Tag Name (‘foodlightactivity’)
        - Total Conversions (‘dfaTotalConversions’)
        - Post Impression Conversions (‘dfaTransactions’)
        - Post Click Conversions (‘dfaActions’)
        - Revenue (dfaRevenue)
    - ‘Include Removed Entities’ - This option will not add new Dimensions to the Data Stream. This option means that removed Entities will be pulled as well.
    - ‘Get Keyword Data’- This option adds the Search Keywords bucket to the Data Stream, which contains the following Dimensions and Measurements:
        - Search Keyword Key (‘keywordId’)
        - Search Keyword (keywordText)
        - Search Keyword Match Type (keywordMatchType)
        - Search Keyword Status (status)
        - Search Keyword Quality Score (qualityScoreCurrent)
        - Search Keyword URL (keywordLandingPage)
        - Impressions (‘impr’)
        - Clicks (‘clicks’)
        - Media Cost (‘cost’)
        - Position (‘avgPos’)