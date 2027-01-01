---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c61c624559e77705ccec6be4a1364db40e9e1da8c555d8d24f80a6515ce663f
title: Naver API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_naver.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_naver.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffced82553ae3b79753095bf0a34966c7bd6830b9191e2ab98d39006a1bcfcab
description: Naver is a Korean search engine, it’s also frequently referred to as 'the Google of South Korea'. This integration allows you to retrieve your search and delivery data from the platform.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Naver API Connector

Naver is a Korean search engine, it’s also frequently referred to as 'the Google of South Korea'. This integration allows you to retrieve your search and delivery data from the platform.

- **Channel**: Search
- **Data Stream Type**: Ad, Search Keywords, Conversion Tag, Search Keywords with Conversion Tags
- **Data Lagging**: 1 Day

## Prerequisites

To connect to Naver API, provide a valid Customer ID, Access License, and Private Key. Complete the following steps to obtain these prerequisites:

1. Sign up to NAVER SEARCH ADVERTISER's Center ([http://searchad.naver.com](http://searchad.naver.com))
2. Go to [http://manage.searchad.naver.com](http://manage.searchad.naver.com)
3. Go to Tools > API Manager
4. Create API license

## General Setup

After entering your credentials, select the relevant account you want to retrieve data for.

## Extended Properties

- Get Keywords - Select this checkbox to retrieve Keywords data in addition to the Delivery data retrieved by the API by default.
- Get Conversions - Select this checkbox to retrieve Conversion data in addition to the Delivery data retrieved by the API by default.

## QA Your Data

1. Create the desired report in the Naver platform for the required date range.
2. Next, process the relevant Data Stream in Marketing Cloud Intelligence Data Pipelines for the same date range.
3. Create a Report/Pivot Table within Marketing Cloud Intelligence Data Pipelines containing the exact same Dimensions and Measurements for the same report and date range.
4. Compare the Measurement Totals and make sure they’re aligned.