---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86a41e33d85c0939b4e0ce388066917c9843d9b7eec5cf1c87a0eb5b7d94671d
title: Baidu API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_baidu.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_baidu.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4176c7fc70cd4ec8c198efbf6d19e2bef5a4bf73e86430c2eba786dd0ffe7432
description: Baidu, Inc. operates as an Internet Search Provider, which offers internet search solutions and online marketing solutions.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Baidu API Connector

Baidu, Inc. operates as an Internet Search Provider, which offers internet search solutions and online marketing solutions.

- **Data Stream Type**:
    - Ads
    - Search Keywords
    - Conversion Tag
    - Conversion Tag with Keywords
- **Data Lag**: 1 Day

## Prerequisites

- You’ll must provide your Username, Password, and App Token (API Key). Complete the following steps to retrieve your App Token:
    1. Log into the Baidu Business Developer Center.
    2. Navigate to the ‘Personal Center’.
    3. Apply for API permissions and then copy the Key.
    4. Enter your Username, Password, and App Token into the Authentication box.
    5. Under ‘Credentials’ select the Account you wish to connect to Marketing Cloud Intelligence Data Pipelines

## Extended Properties

- Get Keyword - When this box is checked, a Keywords Report is retrieved in addition to the Ad Group data retrieved by the API by default. This added report is mapped to the Search Keywords Data Stream Type.
- Get Conversions - When this box is checked, a Conversions Report is retrieved in addition to the Adgroup data retrieved by the API by default. This added report is mapped to the Conversion Tags Data Stream Type.

## QA Your Data

- Create the desired report in the Baidu UI for the required date range. Then, process the relevant Data Stream in Marketing Cloud Intelligence Data Pipelines for the exact same date range.
- There are three types of Baidu reports that Marketing Cloud Intelligence Data Pipelines can retrieve:
    - Ad Group Report - The default report when no Extended Properties are selected
    - Keywords Report - This is retrieved when ‘Get Keywords’ is selected in the Extended Properties
    - Conversions Report - This is retrieved when ‘Get Conversions’ is selected in the Extended Properties
- Create a Report/Pivot Table within Marketing Cloud Intelligence Data Pipelines containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.
- To ensure that you’ve mapped the Entity relationships correctly, filter the Baidu report for a certain Dimension value and make sure that the list of associated Dimensions seen in the Baidu report corresponds to what you see in Intelligence Data Pipelines when the same filtering is applied.
- Under the above filtering, make sure that the Measurement values are aligned as well.