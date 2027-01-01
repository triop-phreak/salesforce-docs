---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfe2ad369f790eaba0609502463c9f3771e1e0a60b18d54fe10ae3676895040f
title: Quora Ads API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_quora_ads.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_quora_ads.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbf572e63d7cdd492109a11c9b242ea8cb4b019141d44385698a83bb36c132f3
description: Quora is an online community that allows users to share knowledge (by asking and answering questions). Quora is one of the highest-quality user-generated content platforms.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Quora Ads API Connector

Quora is an online community that allows users to share knowledge (by asking and answering questions). Quora is one of the highest-quality user-generated content platforms.

Click [here](https://www.quora.com/about) for more information about Quora.

- **Channel**: Display
- **Data Stream Type**: Ads, Conversion Tag
- **Data Lagging**: 1 Day

## Prerequisites

Provide a valid Quora Ads username and password.

## General Setup

In the Credentials area, if you have already set up your Quora user, you can select the name from the dropdown list. If not, click Add new to define a new user.

## Extra Information

The attribution window of the Conversion data is set to the default, 28 days click and 1-day view.

## Known Issues

- The connector supports all Conversion Types available in Quora but unfortunately, due to limitations on Quora’s end, this doesn’t include any new Conversion Types that might be added by Quora in the future. If you’re missing a Conversion Type in your data, contact Support.
- There may be discrepancies with the total of data that is retrieved at the Ad level in Marketing Cloud Intelligence Data Pipelines compared to the totals in Quora. This is because Marketing Cloud Intelligence Data Pipelines displays the total of data based on a run-time calculation that doesn’t include deleted Ads, where Quora includes deleted Ads in their calculation (although they aren’t displayed).

## QA Your Data

This section outlines the steps to take to make sure your Data is working in Marketing Cloud Intelligence Data Pipelines.

1. Create the desired report in the UI for the required date range.
2. Next, process the relevant Data Stream in Marketing Cloud Intelligence Data Pipelines for the same date range.
3. Create a Report/Pivot Table within Marketing Cloud Intelligence Data Pipelines containing the exact same Dimensions and Measurements for the same report and date range.
4. Compare the Measurement Totals and make sure they’re aligned.

Compare the Conversions Data as follows:

1. Go to the Ads Manager in Quora
2. Configure filters.
3. Click Download Ads.
4. Compare Quora conversions to Marketing Cloud Intelligence Data Pipelines conversions.
5. Contrary to how it’s displayed in the UI, the Conversion Metrics in Marketing Cloud Intelligence Data Pipelines are transposed. For example, in the UI - there’s a Measurement for each conversion type, Generic, App Installs, Purchase etc. In Marketing Cloud Intelligence Data Pipelines, to align with the Data Model and other platforms, the type of the conversion is returned as a value of a Conversion Tag Category Dimension, while the metric values of all conversions are available in the Total Conversions metric