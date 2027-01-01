---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26be9a65c64c2352be5d048da22773af3f77e71fdb54ab52aad1fa54a01ddfc0
title: Amazon DSP API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_amzndsp.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_amzndsp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2baf7d13170da89768558c6a34a47d086f3c05435e74e9ec927e41e55e00281
description: Amazon DSP is a demand-side platform that enables advertisers to programmatically buy display, video, and audio ads both on and off Amazon.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Amazon DSP API Connector

Amazon DSP is a demand-side platform that enables advertisers to programmatically buy display, video, and audio ads both on and off Amazon.

- Channel: Display
- Data Stream Types:
    - Ads
    - Conversion Tag
- Data Lag: 1 Day

## Prerequisites

To connect to the Amazon DSP API, you need a valid Username and Password.

## Details

The Amazon DSP data stream is only able to process data for the past 90 days.

## General Setup

After entering your credentials, select the relevant profile you want to retrieve data for.

## Extended Properties

This connector always retrieves datasets for both Amazon Campaign Types—Sponsored Products, and Headline Search Ads regardless of what is configured in the Extended Properties of the Data Stream.

- Get Conversions - Select this checkbox to retrieve Conversion data in addition to the Delivery data retrieved by the API by default

## QA Your Data

- Create the desired report in the Amazon DSP platform for the required date range.
- Next, process the relevant Data Stream in Marketing Cloud Intelligence for the same date range.
- Create a Report/Table Widget/Pivot Table within Marketing Cloud Intelligence containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.