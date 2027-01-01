---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 128910d593e51b8e802120db0f1dda9abb7b48bed50869d1b63a8b13cb73bf9e
title: Twitter Public (Competitive) API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_twitter_public.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_twitter_public.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1c6e4bb1db50479e0fae9fc522f36b4ac47c64c0b33c3b991d659a5f8d55f79
description: Twitter Public (Competitive) API Connector
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Twitter Public (Competitive) API Connector

Twitter Public (Competitive) API Connector

- **Channel**: Social, Competitive

## Prerequisites

Valid Twitter Username and Password.

## Details

- Not all fields retrieved via the API are automatically mapped; if you wish to include a certain field that's not mapped by default, use Manual Mapping.
- Since the Twitter Public API retrieves public data such as Followers, Likes, Retweets, etc., validating your data should be done by comparing it to those Measurements’ values for the specific element you’re tracking on the Twitter platform.
- All the Measurements in the Twitter Public API are aggregated as LIFETIME; Twitter Public Connector are also LIFETIME Measurements.
- Since this Connector only retrieves only the current date's data for the date on which the retrieval takes place, it isn’t possible to reprocess historical data; you won’t be able to reprocess past dates in Twitter Public Data Streams.

## Extended Properties

- Twitter Screen Name: Enter the Screen Name you wish to track. You can enter up to 5 Twitter Account Screen Names separated by a comma, per Data Stream. The Twitter Screen Name is the name after the @ symbol in Twitter. For example: @pagename - the Twitter Screen Name is pagename.