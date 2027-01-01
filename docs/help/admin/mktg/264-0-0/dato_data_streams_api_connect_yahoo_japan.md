---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95c9bf9c63832df75a8abe6d500709633384b4bb2bb837b66fb9c66927b2b82e
title: Yahoo Japan Display API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_yahoo_japan.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_yahoo_japan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84df30a316c381f899bf16db2a72e7b26b7c35653b7f8170d4703eea88f43670
description: Yahoo! JAPAN Display delivers ads based on Yahoo’s ad distribution technology on several Yahoo! JAPAN services such as News, Auction, and Shopping. This API integration allows you to retrieve ad data from the Yahoo Japan platform.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Yahoo Japan Display API Connector

Yahoo! JAPAN Display delivers ads based on Yahoo’s ad distribution technology on several Yahoo! JAPAN services such as News, Auction, and Shopping. This API integration allows you to retrieve ad data from the Yahoo Japan platform.

This connector is the successor of Yahoo! JAPAN YDN API that was deprecated in December 2020.

- Channel: Display
- Data Stream Type: Ads
- Data Lagging: 1 day

## Prerequisites

To connect to Yahoo Japan Ads API, you need a valid Yahoo Japan API Account v12 or higher, API Password, and Account ID. Contact your Yahoo! Japan Display representative to gain API access.

## General Setup

After entering your credentials, select the relevant account you want to retrieve data for.

## Extended Properties

- Use new Impression measurement - Select this checkbox to retrieve your new Impressions from Yahoo JAPAN instead of the old impressions

## How to QA Your Data

- Create the desired report in the Yahoo Japan Display platform for the required date range.
- Next, process the relevant Data Stream in Marketing Cloud Intelligence for the same date range.
- Create a Report/Table Widget/Pivot Table within Marketing Cloud Intelligence containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.