---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed33786de5db32c15576008ca7adca1eeef77209c27c6738d315b95b799ffac3
title: Google Display and Video 360 TrueView API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_gdisvid360tv.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_gdisvid360tv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b672f5e89c1096a256148d05a98b8c16faf2e500f525b3aa2cdd3a248ec9fd81
description: TrueView line items allow you to create video campaigns with a range of formats to engage customers on YouTube and across the web on partner sites and apps.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Google Display and Video 360 TrueView API Connector

TrueView line items allow you to create video campaigns with a range of formats to engage customers on YouTube and across the web on partner sites and apps.

- **Channel**: Display
- **Data Stream Type**:
    - Ads
- **Data Lag**: 1 day

## Prerequisites

In order to connect to Display & Video 360 TrueView, you need a valid DV360 TrueView username and password with at least ‘Read Only’ permissions or higher.

## Details

- Marketing Cloud Intelligence Data Pipelines pulls data from the ‘TrueView Report’ in DV360 TrueView.

## General Setup

- After entering your credentials, select the relevant Partner you want to retrieve data for.
- To retrieve all Advertisers, leave the Advertiser box empty.
- If you want to retrieve data for a specific Partner or Advertiser then select the relevant Partner or Advertiser from the respective list. If either list doesn’t populate automatically, or you can’t find the Partner or Advertiser that you want to retrieve data for, enter the Partner and/or Advertiser IDs into the Override Partner Id and/or Override Advertiser Ids section under Extended Properties (see Extended Properties).

## Extended Properties

- Override Partner Id - Enter the Partner Ids you want to pull data for. Use this section if the Partner list didn’t populate automatically, or you can’t find the Partner that you want to retrieve data for under the General Settings section. (see General Setup).
- Override Advertisers Ids - Enter the Advertiser Ids you want to pull data for. Use this section if the Advertiser list didn’t populate automatically, or you can’t find the Advertiser that you want to retrieve data for under the General Settings section. (see General Setup). Insert multiple Advertisers IDs by separating them with a comma.
- Additional Breakdown - Select one of the available options to add further breakdowns to the data retrieved by the API, resulting in a higher level of granularity on which the Measurements can be sliced. You can only select one type of Breakdown in any given Google Display & Video 360 TrueView API Data Stream. The following Additional Breakdowns are available when pulling data from the DV360 TrueView API in addition to the standard data being pulled:
    - TrueView Ad - Select to pull TrueView ad data and add the DimensionsTrueView Ad ID and TrueView Ad to the dataset.
    - Device Type - Select to pull device data and add the Dimension ‘Device Type’ to the dataset.

## Known Issues

- Due to a limitation with the DV360 API some data might not load as fast as it does with other connectors, which could cause the Data Stream to time out and fail.

## QA Your Data

- Create the desired report in the Google Display & Video 360 platform for the required date range.
- Next, process the relevant Data Stream in Marketing Cloud Intelligence Data Pipelines for the same date range.
- Create a Report/Pivot Table within Intelligence Data Pipelines containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.