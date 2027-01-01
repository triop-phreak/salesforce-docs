---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a00a4d49ef320cf3f03daba19f788dc85a5865781c73a22f046f89502fe9127
title: Instagram Public API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_instagrampub.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_instagrampub.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f94d7539835f000bc4e0b5d280a92d7ae775b01d85724bfbaed7fdb5690c036
description: The Instagram Public (competitive) API allows you to get basic metadata and metrics for other Instagram Business Accounts.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Instagram Public API Connector

The Instagram Public (competitive) API allows you to get basic metadata and metrics for other Instagram Business Accounts.

- **Channel**: Social, Competitive
- **Data Stream Type**: Competitive

## Prerequisites

A valid Facebook Username and Password connected to a Facebook Page linked to an Instagram Business Account. Read more about this API’s prerequisites [here](https://developers.facebook.com/docs/instagram-api/getting-started).

## Details

- Not all fields retrieved via the API are mapped automatically. If you wish to include a certain field that isn’t mapped by default, use Manual Mapping
- All the Measurements in the Instagram Public API are aggregated as LIFETIME (LIFETIME aggregation means that Measurements hold the total accumulated value up until the current date.)
- Since this connector only retrieves the data for the date of retrieval - you won’t be able to reprocess past dates in Instagram Public Data Streams

## Known Issues

The Instagram API Connector can only retrieve data for Instagram Business Accounts and not private Instagram Accounts. There are two ways to tell if the account is a business account:

- The Business Type is listed directly under the account’s name.
- The account’s profile includes the 'Email', 'Directions', or 'Call' buttons.

## Extended Properties

Instagram Account Name: Enter the Instagram Account Name you wish to track. You can enter up to 5 Instagram Business Account Names per Data Stream, separated by a comma. The Instagram Account Name appears at the top of the Instagram page.

## How to QA

- In Instagram, click the relevant element - for example, the post you’re comparing - and check its totals for the Measurements retrieved by the Instagram Public API (IE: Followers, Comments, Likes, and so on).
- Compare those Measurement totals to the totals you see in Marketing Cloud Intelligence Data Pipelines for the same element.