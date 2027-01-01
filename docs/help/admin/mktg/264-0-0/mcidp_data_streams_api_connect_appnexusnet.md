---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3435d027e5781935de87a6c320e1cfa7903c26547afc692ab6718a2a88a97c48
title: AppNexus Network API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_appnexusnet.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_appnexusnet.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a28ab5bb831ea5505f5ce5f2e6f0578edbc220b9825eeb339c3c4ea357f0f5d
description: AppNexus is a global internet technology company that operates an independent marketplace for digital advertising, and enterprise technology for buyers and sellers of digital ads. AppNexus Network is used to retrieve high-level performance data for a selected member of the AppNexus Network.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# AppNexus Network API Connector

AppNexus is a global internet technology company that operates an independent marketplace for digital advertising, and enterprise technology for buyers and sellers of digital ads. AppNexus Network is used to retrieve high-level performance data for a selected member of the AppNexus Network.

- **Channel**: Display
- **Data Stream Type**:
    - Ads
    - Conversion Tag
- **Data Lag**: 1 Day

## Prerequisites

To connect to AppNexus Advertiser, you need a valid AppNexus user with API access enabled on the user level. If your username and password don’t grant you access to the API, contact your AppNexus representative.

## Details

If you don't want to retrieve data for all the available Advertisers, use the Data Load Rules to filter out Advertisers.

## General Setup

After you’ve entered your credentials, select the Member you want to pull data for.

## Extended Properties

- Location Breakdown - Select this to add a further breakdown to the data retrieved by the API, resulting in a higher level of granularity on which the Measurements can be sliced. The following Breakdown is available when pulling data from the AppNexus Network API, in addition to the standard data being pulled:
    - Country - Select this to pull country data and add the Dimension ‘Country’ to the dataset.
    - TimeZone Breakdown - Select the time zone for which you want to pull data. (This is only available for the Geo Analytics Report. Billing data is always be based in the UTC Time Zone.)
- Get Conversions Data - Select this checkbox to retrieve Conversion and Revenue data besides the Delivery data retrieved by the API by default. The following fields are added and mapped to the Conversion Tag Data Stream Type:
    - Total Conversions
    - Revenue
    - Post Impression Revenue
    - Post Impression Conversions
    - Post Click Revenue
    - Post Click Conversions
    - Conversion Tag Key
- Get Creative Level Data - Select this checkbox to retrieve creative level data besides the Delivery data retrieved by the API by default. The following fields are added and mapped to the Conversion Tag Data Stream Type:
    - Creative Name
    - Creative Key
    - Creative Format
- Get Video Metrics - Select this checkbox to retrieve video metric data besides the Delivery data retrieved by the API by default. (Note that Video Measurements can’t be retrieved along with Billing Period Values). The following fields are added and mapped to the Ads Data Stream Type:
    - Video Plays
    - Video Fully Played
    - Video Competitions 75%
    - Video Competitions 50%
    - Video Competitions 25%

## Known Issues

AppNexus stopped supporting Campaigns in Augmented Line Items (ALI) in August 2019. Instead, they use Splits. Since Campaign ID and Name fields are mapped by default, these fields return empty for ALIs. Split ID and Name are available unmapped.

## QA Your Data

- Create the desired report in the AppNexus platform for the required date range.
- Process the relevant Data Stream in Marketing Cloud Intelligence Data Pipelines for the same date range.
- Create a Report/Pivot Table within Intelligence Data Pipelines containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.