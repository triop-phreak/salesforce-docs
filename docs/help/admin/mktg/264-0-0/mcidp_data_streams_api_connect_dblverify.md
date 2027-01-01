---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 429a098d4872aefa33bb42238e792f9083ae49f9e7fece970cdeef1902925700
title: DoubleVerify API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_dblverify.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_dblverify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 748b56f3f19df6f069b0a011ed3557644b6a8650ed5c14410b67143a6e908fff
description: Use the DoubleVerify API Connector to pull your DoubleVerify measurements and verification data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# DoubleVerify API Connector

Use the DoubleVerify API Connector to pull your DoubleVerify measurements and verification data.

- **Channel**: Display
- **Data Stream Type**: Ads Verification
- **Data Lag**: 1 Day

## Prerequisites

DoubleVerify API Token. To retrieve your Token from DoubleVerify Pinnacle:

1. Log in to Pinnacle.
2. Navigate to the Analytics dropdown menu and select Data API.
3. Select Create Token.
4. Choose the Reporting Programs for which you would like to create a token, then select Create.
5. Copy the Access Tokens

## General Setup

To authenticate, add your Token.

- Name (optional) — Enter a meaningful name to help you recognize your various DoubleVerify Data Source Authentications.
- Token — Add the Token taken from the Pinnacle UI.

## Extended Properties

Display and Video viewability metrics are pulled by default. If you want to pull additional metrics you can select the desired group of the metrics from the extended properties.

## QA Your Data

- Create the desired report in the Double Verify Pinnacle platform for the required date range.
- Next, process the relevant Data Stream in Marketing Cloud Intelligence Data Pipelines for the same date range.
- Create a Report/Pivot Table within Intelligence Data Pipelines containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.