---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8820fc61dbca37638d875fba20906e0265f0e4922665000d8fd88fa8f39355d4
title: Integral Ad Science Custom API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_integral_custom.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_integral_custom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40c9dfe93241830b1dd8767f5bf0b392f2618bfc443753dbadca8b3e95cd4091
description: Integral Ad Science Custom (IAS Custom) is an ad verification connector that streams performance, viewability, brand safety, invalid traffic, site quality, video, and other IAS report data into Marketing Cloud Intelligence.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Integral Ad Science Custom API Connector

Integral Ad Science Custom (IAS Custom) is an ad verification connector that streams performance, viewability, brand safety, invalid traffic, site quality, video, and other IAS report data into Marketing Cloud Intelligence.

- Channel: Ad Verification
- Data Stream Type: Ads Verification
- Data Lagging: 1 day

## Prerequisites

To connect to IAS Custom, you need valid IAS credentials and access to the IAS account and reports that you want to sync.

## Details

Data is retrieved from IAS Performance reports. You can select a report type, choose available metrics, add custom dimensions, and define custom metrics.

The connector supports these Performance report types:

- Brand Safety
- Carbon Emissions
- Failure Reasons
- Invalid Traffic
- Invalid Traffic By Type
- Quality Impressions
- Risk Categories
- Site Quality
- Summary
- Video
- Video Quartiles
- Viewability
- Viewability Distribution
- Viewability Gross Net
- Viewability Gross Net Impressions
- Viewability Rendered

## General Setup

After selecting your IAS credentials, select the account, report type, metrics, and initial data fetch date range.

- The selected report type determines which metrics appear in the **Metrics** dropdown. To include metrics from other IAS reports, enter the metric names manually in the **Metrics** text box.
- Dimensions: Enter dimensions separated by commas. Default dimensions can include Date, Campaigns, and Format.
- Metrics: Select metrics from the dropdown, or enter additional metric names separated by commas.
- Custom Metric: Enter the IAS custom metric ID provided for your account. Each client can use a maximum of one custom metric in custom reports. Custom metrics are defined by IAS. For example, viewability metric based on 70% of the ad surface being in view for 3 seconds.

## Known Limitations

- You can process data from the last 180 days only. To process older data, contact support.
- Each client can use only one IAS custom metric. The custom metric ID must be associated with the selected IAS account or team. If the ID isn’t associated with the account, the API returns an error.