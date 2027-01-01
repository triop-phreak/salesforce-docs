---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b9bc771ea3698db89d878a469b0193a1cecf14fd0f0c5015ebe351088621424
title: Adjust API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_adjust.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_adjust.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 659b25307112020a49d76f63211fe5d5adfee92caf175df4bf019c95c829ae98
description: Adjust provides analytics, measurement, and fraud prevention solutions for mobile app marketers worldwide.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Adjust API Connector

Adjust provides analytics, measurement, and fraud prevention solutions for mobile app marketers worldwide.

**Channel**: Display

**Data Stream Type**:

- Ads
- Conversion Tags
- Conversion Tag Keywords
- Generic
- Search Keywords
- Web Analytics
- Web Analytics Events
- Web Analytics Pages
- Web Analytics Tags

**Data Lagging**: 1 Day

## Prerequisites

A valid API Token. To retrieve your API Token, log in to your Adjust account and under My Profile select API Token. Copy and paste your API Token into the Authentication box in Marketing Cloud Intelligence.

## Extended Properties

**Data Stream Type** – Select one of the available Data Stream Types you want to map your data to. You can only select one Data Stream Type in any given Adjust API Data Stream.

## QA Your Data

1. Download a compatible report from the Adjust platform
    1. Navigate to the Menu and select Statistics.
    2. Select the App you want to pull data for.
    3. Click the download icon and under Type, select Drill Down.
    4. Download the Report.
2. Process the relevant Data Stream in Marketing Cloud Intelligence for the same date range. Make sure that you select the same App that you selected in the Adjust platform under the Statistics tab.
3. Create a Report/Table Widget/Pivot Table within Marketing Cloud Intelligence containing the exact same Dimensions and Measurements for the same report and date range.
4. Compare the Measurement Totals and make sure they’re aligned.