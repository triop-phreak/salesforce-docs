---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3756dbbfdd98924a8b48f5db259951c3066b5d9ddcc98c5a901fe9a1b5d57785
title: Line Ads API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_lineads.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_lineads.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ea9cbc05c292f7be7561c2beb204f1e49301e2e0e6d65acf2cb70206d732df6
description: LINE Ads is a performance-based ad platform for services related to the LINE chat app that enables you to retrieve delivery data from the platform.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Line Ads API Connector

LINE Ads is a performance-based ad platform for services related to the LINE chat app that enables you to retrieve delivery data from the platform.

- Channel: Display
- Data Stream Type: Ads
- Data Lagging: 1 Day

## Prerequisites

To connect to the LINE Ads connector, provide a valid username, password, and API secret key. Click [here](https://developers.line.biz/en/docs/line-ads-api/#authentication) to learn how to access your LINE Ads secret key.

If you encounter any technical issues with retrieving your API secret key, contact Line Ads support.

## General Setup

After entering your credentials, select the relevant account you want to retrieve data for.

## How to QA Your Data

1. Create the desired report in the LINE Ads platform for the required date range.
2. Next, process the relevant Data Stream in Marketing Cloud Intelligence for the same date range.
3. Create a Report/Table Widget/Pivot Table within Marketing Cloud Intelligence containing the exact same Dimensions and Measurements for the same report and date range.
4. Compare the Measurement Totals and make sure they’re aligned.