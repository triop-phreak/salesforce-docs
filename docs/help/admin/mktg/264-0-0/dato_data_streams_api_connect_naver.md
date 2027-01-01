---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6b3b79541fbeb7d422d281cbde1e83ca1b2f4564d2d9c5fba5fe31ac79fc9a1
title: Naver API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_naver.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_naver.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db48a975e53670e05d967c57f8e156b95be704b6019539b020664ba2d73050d7
description: Naver is a Korean search engine, it’s also frequently referred to as 'the Google of South Korea'. This integration allows you to retrieve your search and delivery data from the platform.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Naver API Connector

Naver is a Korean search engine, it’s also frequently referred to as 'the Google of South Korea'. This integration allows you to retrieve your search and delivery data from the platform.

- Channel: Search
- Data Stream Type: Ad, Search Keywords, Conversion Tag, Search Keywords with Conversion Tags
- Data Lagging: 1 Day

## Prerequisites

To connect to Naver API, provide a valid Customer ID, Access License, and Private Key. Complete the following steps to obtain these prerequisites:

1. Sign up to NAVER SEARCH ADVERTISER's Center ([http://searchad.naver.com](http://searchad.naver.com))
2. Go to [http://manage.searchad.naver.com](http://manage.searchad.naver.com)
3. Go to Tools > API Manager
4. Create API license

## General Setup

After entering your credentials, select the relevant account you want to retrieve data for.

## Historical Data Retrieval Limit

You can retrieve Naver Search Ads data only for dates within the past 365 days. Marketing Cloud Intelligence doesn’t create processing jobs for earlier dates.

## Extended Properties

- Get Keywords - Select this checkbox to retrieve Keywords data in addition to the Delivery data retrieved by the API by default.
- Get Conversions - Select this checkbox to retrieve Conversion data in addition to the Delivery data retrieved by the API by default.

## QA Your Data

- Create the desired report in the Naver platform for a date range within the previous 365 days.
- Next, process the relevant Data Stream in Marketing Cloud Intelligence for the same date range.
- Create a Report/Table Widget/Pivot Table within Marketing Cloud Intelligence containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.