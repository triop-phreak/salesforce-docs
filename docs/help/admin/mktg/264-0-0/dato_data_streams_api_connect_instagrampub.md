---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c479f88cde1d97be3b33f420049bbe1c0b3b5aa47e62757c7770040243da6e18
title: Instagram Public API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_instagrampub.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_instagrampub.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e646034ccf6e1a6712f40f35be941a5c83492e65c92cbe19d8a3b757de9a619c
description: The Instagram Public (competitive) API allows you to get basic metadata and metrics for other Instagram Business Accounts.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Instagram Public API Connector

The Instagram Public (competitive) API allows you to get basic metadata and metrics for other Instagram Business Accounts.

- Channel: Social, Competitive
- Data Stream Type: Competitive

## Prerequisites

A valid Facebook Username and Password connected to a Facebook Page linked to an Instagram Business Account. See _Meta Developer Documentation_: [Instagram APIs](https://developers.facebook.com/products/instagram/apis/).

## Details

- Not all fields retrieved via the API are mapped automatically. If you wish to include a certain field that isn’t mapped by default, use Manual Mapping
- All the Measurements in the Instagram Public API are aggregated as LIFETIME (LIFETIME aggregation means that Measurements hold the total accumulated value up until the current date.)
- Since this connector only retrieves the data for the date of retrieval, you can’t reprocess past dates in Instagram Public Data Streams.

## Known Issues

The Instagram API Connector can only retrieve data for Instagram Business Accounts and not private Instagram Accounts. There are two ways to tell if the account is a business account:

- The Business Type is listed directly under the account’s name.
- The account’s profile includes the 'Email', 'Directions', or 'Call' buttons.

## Extended Properties

Instagram Account Name: Enter the Instagram Account Name you wish to track. You can enter up to 5 Instagram Business Account Names per Data Stream, separated by a comma. The Instagram Account Name appears at the top of the Instagram page.

## How to QA

- In Instagram, click the relevant element, such as the post you’re comparing, and check its totals for the Measurements retrieved by the Instagram Public API.
- Compare those Measurement totals to the totals you see in Marketing Cloud Intelligence for the same element.