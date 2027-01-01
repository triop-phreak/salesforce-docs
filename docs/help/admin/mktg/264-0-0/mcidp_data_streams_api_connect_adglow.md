---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91a400848af48be762264a6f66cc85115836cb605c00a1b6d6a18b813307968d
title: Adglow API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_adglow.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_adglow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34de38da3ec096589284f82801d819df09394f7cfd7aba2e2081fba0a9768ccf
description: Adglow is a Social Media Advertising Campaign Management Tool.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Adglow API Connector

Adglow is a Social Media Advertising Campaign Management Tool.

- **Channel**: Display
- **Data Stream Type**: Ads and Conversion Tag
- **Data Lag**: 1 Day

## Details

- To retrieve data via the Adglow API, your campaigns must be listed within Adglow’s billing system. Contact your Adglow representative to list your campaigns in their billing system.
- Currently, Marketing Cloud Intelligence Data Pipelines only supports Facebook data.

## Prerequisites

A valid Adglow username and password required. Contact your Adglow representative to receive these credentials.

## QA Your Data

- Create the desired report in Adglow for the required date range. Only Facebook reports can currently be retrieved. Next, process the relevant Data Stream in Marketing Cloud Intelligence Data Pipelines for the same date range.
- Create a Report/Pivot Table within Marketing Cloud Intelligence Data Pipelines containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.