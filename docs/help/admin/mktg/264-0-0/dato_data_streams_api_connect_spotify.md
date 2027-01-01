---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72d21d78b842d1eae5bb79bcc8a8803e60ffad93a4a8b0d0bcd32d021d86396f
title: Spotify Ads API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_spotify.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_spotify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39f2422133ea098d376ac062dbf62b3cac5bbec835a7e1a98741011c2812127b
description: Spotify Ad Studio is an ad server that provides tools for advertisers to create campaigns and track them in Spotify, a digital music service. Through Spotify's integration with Marketing Cloud Intelligence, you can access your Ad Studio campaign data within Intelligence's platform.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Spotify Ads API Connector

Spotify Ad Studio is an ad server that provides tools for advertisers to create campaigns and track them in Spotify, a digital music service. Through Spotify's integration with Marketing Cloud Intelligence, you can access your Ad Studio campaign data within Intelligence's platform.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note The Spotify Ads connector was updated to the latest API version V2. Due to this update, Platform/Country breakdown is no longer available, and these fields were deprecated: Dimensions: Campaign Advertiser and Campaign Advertiser Id, Measurements: Serves. As a result, data pulled by the API doesn’t populate the respective mapped fields’ values. Values retrieved from previous API runs will remain in the database, and will be available for reporting purposes. Due to the upgrade introduced to the API by Spotify, expect longer retrieval and processing times for Spotify Ads data streams.

- Channel: Display
- Data Stream Type: Ads, Conversion Tag
- Data Lagging: 1 day

## Prerequisites

To connect to the Spotify Ads API, you need a valid username and password.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note Only Ad Studio campaigns can be pulled in. All other account types don’t appear.

## Details

- When setting the end time for a report, the data includes the following hour (For example, a report with an end time of 23:00 will include data through 23:59)

## General Setup

After entering your credentials, select the relevant profile you want to retrieve data for.

## Extended Properties

- Get Conversions - Select this checkbox to retrieve Conversion data in addition to the Delivery data retrieved by the API by default.

## How to QA Your Data

- Create the desired report in the Spotify Ad Studio platform for the required date range.
- Next, process the relevant Data Stream in Marketing Cloud Intelligence for the same date range.
- Create a report, table widget, or pivot table within Marketing Cloud Intelligence containing the exact same dimensions and measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.