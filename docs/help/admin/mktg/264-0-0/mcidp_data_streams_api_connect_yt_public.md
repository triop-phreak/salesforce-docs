---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ba35c71f90328bcd4e48e9f554c6bc7315554ebb78a8bbaae2aaaa0f7f522db
title: YouTube Public (Competitive) API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_yt_public.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_yt_public.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db0036e7d9c5b307c4d1f280f11bd3171ae019730b5f9a68a797688431e894da
description: YouTube Public (Competitive)
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# YouTube Public (Competitive) API Connector

YouTube Public (Competitive)

- **Channel**: Social, Competitive
- **Data Stream Type**: Social Objects
- **Data Lagging**: 2 days

## Prerequisites

Valid YouTube Username and Password

## Details

- Not all fields retrieved via the YouTube Public API are automatically mapped. If you wish to include a certain field that's not mapped by default, use Manual Mapping.
- Since the YouTube Public API retrieves public data such as Channel Likes, Channel Views, Video Views etc., validating your data should be done by comparing it to those Measurements’ values for the specific element - IE: Channel, Video, and so on - you’re tracking on the YouTube platform.
- All the Measurements in the YouTube Public API are aggregated as LIFETIME Since this Connector only retrieves data for the date on which the retrieval takes place, it’s impossible to reprocess historical data in YouTube Public Data Streams.

## Extended Properties

- Channels: Enter the Channel Name you wish to track. You can enter up to 5 Channels separated by a comma per Data Stream.

## Known Issues

- As the YouTube Public API can only retrieve up to 256 Videos at once, only the 256 most recent Videos are retrieved every time a YouTube Public API Data Stream runs. This limitation is per Data Stream, so if you wish to retrieve Channels containing many Videos, choose to pull one Channel per Data Stream.