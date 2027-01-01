---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd3b372329800719530785ce3a6b435f1685cf9cb4c7d963f51e49a967839886
title: Reddit Ads API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_reddit_ads.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_reddit_ads.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e565b5606e04363089b3e76a1403085e66cb288cf948c02e971f0fd9523a078
description: Reddit is a social news aggregation, web content rating, and discussion website. Reddit Ads is a platform users can purchase and manage advertising space.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Reddit Ads API Connector

Reddit is a social news aggregation, web content rating, and discussion website. Reddit Ads is a platform users can purchase and manage advertising space.

- Channel: Display
- Data Stream Type: Ads, Conversion Tag
- Data Lagging: 1 Day

## Prerequisites

To connect to Reddit Ads, provide a valid Reddit username and password. Currently, Reddit Ads API is in Beta, to get your account allow-listed for the API, contact your Reddit representative.

## General Setup

Enter your credentials, then select the relevant Account you want to retrieve data for.

## Known Issues

- Get Conversions Data - Select this checkbox to retrieve Conversion and Revenue data besides the Delivery data retrieved by the API by default. These fields are added and mapped to the Conversion Tag Data Stream Type:
    - Total Conversions
    - Post Impression Conversions (7 Days)
    - Post Impression Conversions (28 Days)
    - Post Impression Conversions
    - Post Click Conversions (7 Days)
    - Post Click Conversions (28 Days)
    - Post Click Conversions
    - Conversion Tag Name
    - Conversion Tag Category

## QA Your Data

This section outlines the steps to take to make sure your data is working in Marketing Cloud Intelligence.

1. Create the desired report in the Reddit Ads platform for the required date range.
2. Next, process the relevant Data Stream in Marketing Cloud Intelligence for the same date range.
3. Create a Report/Table Widget/Pivot Table within Intelligence containing the exact same Dimensions and Measurements for the same report and date range.
4. Compare the Measurement Totals and make sure they’re aligned.

Compare the Conversions Data as follows:

1. Go to your Ads Manager.
2. Under Metrics, select the metrics you want to include in the report and click Apply.
3. You can either compare the totals in the Reddit Ads Manager or export it to CSV. Compare the Reddit Ads conversions to Marketing Cloud Intelligence conversions.
4. Contrary to how it’s displayed in the Reddit platform, the Conversion Metrics in Marketing Cloud Intelligence are transposed. For example, in the UI - there’s a Measurement for each conversion type, Add to Wishlist, Lead, Page Visit, Purchase, and so on.
5. In Marketing Cloud Intelligence, to align with the Data Model and other platforms, the type of the conversion is returned as a value of a Conversion Tag Category Dimension, while the Measurement values of all conversions are available in the Total Conversions Measurement.
6. The Total Conversions Measurement reflects the attribution window as defined in the Reddit account. Marketing Cloud Intelligence pulls all available Measurements for View and Click - 1 day, 7 days, and 28 days, which can be mapped manually. If you aren’t comparing Totals, ensure that you compare the Conversion Measurements in Reddit with the corresponding Measurements in Marketing Cloud Intelligence.