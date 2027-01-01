---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36a15d8a785274435e50e062675c776760af965f6d763baa6118dceab19a9984
title: Adglow API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_adglow.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_adglow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3acbb3994acecfb3c96dd6f1298edeed5ffe85b8ac009b9824121bf32b39499b
description: Adglow is a Social Media Advertising Campaign Management Tool.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Adglow API Connector

Adglow is a Social Media Advertising Campaign Management Tool.

- Channel: Display
- Data Stream Type: Ads and Conversion Tag
- Data Lag: 1 Day

## Details

- To retrieve data via the Adglow API, your campaigns must be listed within Adglow’s billing system. Contact your Adglow representative to list your campaigns in their billing system.
- Currently, Marketing Cloud Intelligence only supports Facebook data.

## Prerequisites

A valid Adglow username and password required. Contact your Adglow representative to receive these credentials.

## QA Your Data

- Create the desired report in Adglow for the required date range. Only Facebook reports can currently be retrieved. Next, process the relevant Data Stream in Marketing Cloud Intelligence for the same date range.
- Create a Report/Table Widget/Pivot Table within Marketing Cloud Intelligence containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.