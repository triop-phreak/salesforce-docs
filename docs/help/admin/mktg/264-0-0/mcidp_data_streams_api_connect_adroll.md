---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dad22aa4fb6aa26a5633a2e98992f3886e8cebb452164062705127425b70a92
title: Adroll API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_adroll.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_adroll.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4522b7f15a281833d0e80ac4356220361fe2180929782b0f3d63c315e8aa8520
description: AdRoll is an Ecommerce Growth Platform helping brands grow revenue through marketing and ads.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Adroll API Connector

AdRoll is an Ecommerce Growth Platform helping brands grow revenue through marketing and ads.

- **Channel**: Display
- **Data Stream Types**:
    - Ads
    - Conversion Tags
- **Data Lag**: 1 Day

## Prerequisites

A valid AdRoll Username and Password is required.

## Extended Properties

- Get Ads Data Level - When this box is checked, an Ads Data Report is retrieved in addition to the Display data retrieved by the API by default, this added report is mapped to the Ads Data Stream Type.
- Get Conversions - This box is checked by default, and will retrieve a Conversions Report in addition to the Display data retrieved by the API by default, this added report is mapped to the Conversion Tag Data Stream Type.

## QA Your Data

- Create the desired report in the AdRoll UI for the required date range. Then, process the relevant Data Stream in Marketing Cloud Intelligence Data Pipelines for the same date range.
- Select the relevant AdRoll Report, as specified in the Extended Properties of the Data Stream.
- Create a Report/Pivot Table within Marketing Cloud Intelligence Data Pipelines containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.