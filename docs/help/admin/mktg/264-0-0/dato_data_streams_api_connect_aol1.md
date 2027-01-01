---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec0b2f85ded0a0a70a8a7abaf1ce8c22a1508e2d643161201a3630d649a28c8f
title: AOL One Video API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_aol1.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_aol1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7dfa9221f2fac4432774e78feccbadecf18575cbb290a0a6e5648ce1fedbdbf
description: The ONE by AOL API connector retrieves data related to Video Ads that are displayed on mobile devices.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# AOL One Video API Connector

The ONE by AOL API connector retrieves data related to Video Ads that are displayed on mobile devices.

In using our API you'll able to retrieve standard Ads and Conversions data, such as Campaigns, Media Buys, Impressions, Clicks, and Video Measurements.

Additional Measurements and Dimensions, including Viewability Measurements, are also retrieved and are available unmapped. Their relevance depends on your data configuration.

- Channel: Display
- Data Lag: 1 Day

## Prerequisites

- Valid Client ID & Secret – Contact your ONE by AOL representative to receive these credentials. Ask for a Production Client ID and Secret. The Authentication Process is performed by the Marketing Cloud Intelligence Platform.
- Organization ID – The ID is available on the top right menu of the ONE by AOL UI. By clicking your organization name, you’re able to see its ID.

## Extended Properties

Continent and Time-Zone – To generate reports within ONE by AOL, specify the Continent and Time-Zone for the account. This applies to using the API as well and setting the wrong values could lead to discrepancies in the data.

Default values are set (North America, ETC/UTC), so the Data Stream is created without changing these values.

## How to QA Your Data

Generate a report from the Reports section under the ‘Analytics’ menu, including all of the relevant dimensions and measurements. Make sure to set the correct date range, Continent, and Time-Zone.