---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74c79a8d73500843a5ed6200524299588e21648c46a7d00c8b14628a971f6c68
title: YouTube Public (Competitive) API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_yt_public.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_yt_public.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b548ae5245aae914046218ed6ee98e91501358fa0566cac1dfd14c9298948e7f
description: YouTube Public (Competitive)
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# YouTube Public (Competitive) API Connector

YouTube Public (Competitive)

- Channel: Social, Competitive
- Data Stream Type: Social Objects
- Data Lagging: 2 days

## Prerequisites

Valid YouTube Username and Password

## Details

- Not all fields retrieved via the YouTube Public API are automatically mapped. If you wish to include a certain field that's not mapped by default, use Manual Mapping.
- Since the YouTube Public API retrieves public data such as Channel Likes, Channel Views, Video Views etc., validating your data should be done by comparing it to those Measurements’ values for the specific element - IE: Channel, Video, and so on - you’re tracking on the YouTube platform.
- All the Measurements in the YouTube Public API are aggregated as LIFETIME Since this Connector only retrieves data for the date on which the retrieval takes place, it’s impossible to reprocess historical data in YouTube Public Data Streams.

## Extended Properties

- Channels: Enter the Channel Name you want to track. You can specify up to five channels. To retrieve Channel IDs, select Channel IDs and then enter the required IDs. Separate each value with a comma.

## Known Issues

- As the YouTube Public API can only retrieve up to 256 Videos at once, only the 256 most recent Videos are retrieved every time a YouTube Public API Data Stream runs. This limitation is per Data Stream, so if you wish to retrieve Channels containing many Videos, choose to pull one Channel per Data Stream.