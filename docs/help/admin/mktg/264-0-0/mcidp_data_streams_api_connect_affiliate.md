---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe14e995af2e459902273cf1378a9cdf98ea691f6597f7e6c1766be587cecd87
title: Affiliate Future API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_affiliate.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_affiliate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8237ffc7b4a131a4e4654061e4266ca8974c8e905acd56a5d9f92a8535e4924
description: Affiliate Future provides advertisers with an effective marketing solution through its affiliate network and tools.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Affiliate Future API Connector

Affiliate Future provides advertisers with an effective marketing solution through its affiliate network and tools.

- **Channel**: Affiliate Network
- **Data Stream Types**:
    - Ads
    - Conversion Tags
- **Data Lag**: 1 Day

## Prerequisites

A valid Affiliate Future API Key and API Password are required.

- Log in to your Affiliate Future Advertiser account
- Click the Bar Chart icon and select ‘Reporting APIs’
- Scroll to the bottom of the page and click ‘Click here’.
- Under the API Details you’ll find your API Key and API Password.
- Enter your API Key and Password into the Authentication box.

## General Setup

After you authenticate, in the General section, select the Account you want to connect to Marketing Cloud Intelligence Data Pipelines.

## Extended Properties

- Reports Type - The following two reports are available for retrieval from Affiliate Future:
    - Publisher Report
    - Transaction Report (includes both the Sales and Leads reports).

## QA Your Data

- Create the desired report in the Affiliate Future UI for the required date range. Then, process the relevant Data Stream in Marketing Cloud Intelligence Data Pipelines for the same date range.
- Select the relevant Affiliate Future Report, as specified in the Extended Properties of the Data Stream.
- Create a Report/Pivot Table within Marketing Cloud Intelligence Data Pipelines containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.