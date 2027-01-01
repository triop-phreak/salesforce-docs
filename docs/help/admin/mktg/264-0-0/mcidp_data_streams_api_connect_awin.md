---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d2767ef48671957201f817c03249745540e8798482cf9e447582b553515d94d
title: AWIN API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_awin.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_awin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8768b962bb052b8d8c9fd2c087d3611e1594f36ddadc5e6eb116a3f5ece6392c
description: AWIN is a global affiliate marketing network that delivers marketing solutions for advertisers, agencies, and publishers around the world.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# AWIN API Connector

AWIN is a global affiliate marketing network that delivers marketing solutions for advertisers, agencies, and publishers around the world.

- **Channel**: Affiliate
- **Data Stream Type**: Ads
- **Data Lag**: 1 Day

## Prerequisites

- To connect to AWIN, you need a valid AWIN username and API Key. To retrieve your API Key complete the following steps:
    1. Visit [https://ui.awin.com/awin-api](https://ui.awin.com/awin-api) or click the API credentials link in your user menu.
    2. On the following page, enter the password you use to log into AWIN.
    3. Click **Show my API token** to create and display your personal token, which is easily copied to the clipboard.

## Details

This API connector retrieves the Creative Performance Report.

## General Setup

After entering your credentials, select the relevant Account and Advertisers you want to retrieve data for. Leave the Advertisers field empty if you want to pull data for all advertisers.

## Extended Properties

- TimeZone - Select the time zone that matches your AWIN account settings.
- Region - Select the region that matches your AWIN account settings.
- Reporting Date Type- Select the date type you want to pull data for. There are two date types that you can choose from:
    - Transaction - This is the default date type, and is based on the date on which the transactions took place.
    - Validation - This is based on the date on which the commission payment was validated.
- Get Transactions Report - Select this checkbox to pull data at the transaction ID level. Note the following:
    - Transaction ID is unmapped by default. If you map Transaction ID, the row count increases accordingly.
    - For this report type, Marketing Cloud Intelligence Data Pipelines adds a Metric that isn’t included in the AWIN UI that counts the number of rows at Transaction ID level and maps it to Total Conversions.

## QA Your Data

- Create the desired report in the AWIN platform for the required date range. Next, process the relevant Data Stream in Marketing Cloud Intelligence Data Pipelines for the same date range.
- Create a Report/Pivot Table within Intelligence Data Pipelines containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.