---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2e51099510a861f7cb899b9b95c02b22481e2d6fad26f7280ac15d29453314d
title: Line Ads API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_lineads.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_lineads.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30515f1f9a4ccae654060455122e3e65705ec88a78da4118f1c62bcf378f08d7
description: LINE Ads is a performance-based ad platform for services related to the LINE chat app that enables you to retrieve delivery data from the platform.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Line Ads API Connector

LINE Ads is a performance-based ad platform for services related to the LINE chat app that enables you to retrieve delivery data from the platform.

- **Channel**: Display
- **Data Stream Type**: Ads
- **Data Lagging**: 1 Day

## Prerequisites

To connect to the LINE Ads connector, provide a valid username, password, and API secret key. Click [here](https://developers.line.biz/en/docs/line-ads-api/overview/#authentication) to learn how to access your LINE Ads secret key.

If you encounter any technical issues with retrieving your API secret key, contact Line Ads support.

## General Setup

After entering your credentials, select the relevant account you want to retrieve data for.

## How to QA Your Data

1. Create the desired report in the LINE Ads platform for the required date range.
2. Next, process the relevant Data Stream in Marketing Cloud Intelligence Data Pipelines for the same date range.
3. Create a Report/Pivot Table within Marketing Cloud Intelligence Data Pipelines containing the exact same Dimensions and Measurements for the same report and date range.
4. Compare the Measurement Totals and make sure they’re aligned.