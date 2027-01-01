---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5cc3f010e8c9ab3e752020c104508750e6a4a2bdfe4e5b903b5a94e591d9062
title: Search Ads 360 Custom API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_search_ads360_cust.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_search_ads360_cust.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bd16b022c008f6e61e10064a5690e46168e1495c26781a1f1da92f4c290e4ed
description: Search Ads 360
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Search Ads 360 Custom API Connector

Search Ads 360

- **Channel**: Search
- **Data Lagging**: 1 Day

## Prerequisites

Search Ads 360 credentials with at least Advertiser viewer permissions

## When Should I use the Google Search Ads 360 Custom Connector?

The Search Ads 360 API Connector is used to retrieve a predefined set of Dimensions and Measurements, supplied by Search Ads 360’s API. These Dimensions are mapped within the Ads, Conversion Tag, Conversion Tag with Keywords, Search Keywords or Conversion Tag Data Stream Types, depending on the Extended Properties that are selected within the Data Stream. The pre-defined nature of this API means that creating a Data Stream containing any additional fields other than the predefined ones is limited and would require a Feature Request.

The Search Ads 360 Custom API Connector allows you to retrieve fields that are not available through the Standard API, such as Floodlight Dimensions.

Keep in mind that unless you are intending to retrieve a custom set of fields, the standard GSA 360 API Connector would be a better choice, as it is preset to be accurately mapped to the Data Model, while the Custom Connector requires manual setup.

## General Setup

Once authenticated you will need to select the Account and the Advertiser you would like to retrieve. The General, Data Stream Custom Attributes, Advanced and Initial Data Fetch sections in the Data Stream Settings have the same configuration as the regular GSA 360 Connector.

## Extended Properties

- Report Type- Select the Report Type that you wish to pull. The following Reports are available for retrieval:
    - [Account](https://developers.google.com/search-ads/v2/report-types/account)
    - [Campaign](https://developers.google.com/search-ads/v2/report-types/campaign)
    - [AdGroup](https://developers.google.com/search-ads/v2/report-types/adGroup)
    - [Keyword](https://developers.google.com/search-ads/v2/report-types/keyword)
    - [Ad](https://developers.google.com/search-ads/v2/report-types/ad)
- Dimensions - Specify the list of Dimensions you wish to retrieve for the relevant Report as they appear in the GSA 360 documentation (see above). Ensure that you seperate each Dimension using a comma.
- Measurements - Specify the list of Measurements you wish to retrieve for the relevant Report as they appear in the GSA 360 documentation (see above). Ensure that you seperate each Measurement using a comma.
- Data Stream Type- Select the Data Stream Type into which the data will be mapped. You can choose from the following Data Stream Types:
    - Ads
    - Conversion Tag
    - Conversion Tag with Keywords
    - Search Keywords
    - Generic