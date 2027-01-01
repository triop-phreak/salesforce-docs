---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33b93066ac9dc6cde895428831e23ca33941d6ba0515bfb3c4a01cf682b4fca4
title: DoubleVerify API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_dblverify.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_dblverify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01d9946737c524c2cd7a9c777227dcc65cf95db69e0a20e04af7a4c0c44bebdf
description: Use the DoubleVerify API Connector to pull your DoubleVerify measurements and verification data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# DoubleVerify API Connector

Use the DoubleVerify API Connector to pull your DoubleVerify measurements and verification data.

- Channel: Display
- Data Stream Type: Ads Verification
- Data Lag: 1 Day

## Prerequisites

DoubleVerify API Token. To retrieve your Token from DoubleVerify Pinnacle:

1. Log in to Pinnacle.
2. Navigate to the Analytics dropdown menu and select Data API.
3. Select Create Token.
4. Choose the Reporting Programs for which you would like to create a token, then select Create.
5. Copy the Access Tokens

## General Setup

To authenticate, add your Token.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Name</strong></td><td class="slds-cell-wrap">(optional) Enter a meaningful name to help you recognize your various DoubleVerify Data Source Authentications.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Token</strong></td><td class="slds-cell-wrap">Add the Token taken from the Pinnacle UI.</td></tr></tbody></table>

## Extended Properties

Display and Video viewability metrics are pulled by default. If you want to pull additional metrics you can select the desired group of the metrics from the extended properties.

## QA Your Data

- Create the desired report in the Double Verify Pinnacle platform for the required date range.
- Next, process the relevant Data Stream in Marketing Cloud Intelligence for the same date range.
- Create a Report/Table Widget/Pivot Table within Intelligence containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.