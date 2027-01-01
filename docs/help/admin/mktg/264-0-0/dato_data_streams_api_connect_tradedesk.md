---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f91d0b9f4b87ff45444e11aa34bef1438f29dc15e22feb19eb8b7335606316d9
title: The Trade Desk (My Reports) API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_tradedesk.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_tradedesk.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dce6e029a2f9c86435334f154b3c7e31ffb5a11ebc258d183eaa6c03b617610b
description: A Demand-Side Platform (DSP) that allows ad buyer teams to manage data-driven digital advertising campaigns across various advertising formats, including display, video, and social, on a multitude of devices.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# The Trade Desk (My Reports) API Connector

A Demand-Side Platform (DSP) that allows ad buyer teams to manage data-driven digital advertising campaigns across various advertising formats, including display, video, and social, on a multitude of devices.

- Channel: Display
- Data Stream Type: Ads, Conversion Tag
- Data Lagging: 1 Day

## Prerequisites

To connect to The TradeDesk My Reports API, you need a valid username, password and Partner ID, that has access to the My Reports reporting system. To enable API for your user, contact your The TradeDesk representative and request API access for your Partner and 3rd party API access to My Reports.

## General Setup

After entering your credentials, select the Partner and Advertisers you want to retrieve data for. Leave the Advertisers field empty if you want to pull data for all advertisers.

## Extended Properties

- Location Breakdown- Select one of the available options to add further breakdowns to the data retrieved by the API, resulting in a higher level of granularity on which the Measurements can be sliced. The following Breakdowns are available when pulling data from the TradeDesk My Reports API, in addition to the standard data being pulled:
    
    - Country - Select this to pull country data and add the Dimension ‘Country’ to the dataset.
    - Region - Select this to pull Regional data and add the Dimension ‘Region’ to the dataset.
    - Metro - Select this to pull Metro data and add the Dimension ‘Metro’ to the dataset.
    - City - Select this to pull City data and add the Dimension ‘City’ to the dataset.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note
    
    - You can only select one type of Location Breakdown in any given TradeDesk My Reports API Data Stream; however, each consecutive selection will pull the previously listed dataset. For example, if you select Region the Data Stream will retrieve both Country and Region, if you select Metro, the Data Stream will retrieve Country, Region, and Metro, etc.
    - After a Location Breakdown is selected, Creative Data and Frequency are not pulled.
- Get Conversions Data- Select this checkbox to retrieve conversion data. The following fields will be added and mapped to the Conversion Tag Data Stream Type:
    - Total Conversions Revenue
    - Post Impression Revenue
    - Post Impression Conversions
    - Post Click Revenue
    - Post Click Conversions
    - Conversion Tag Name

## How to QA Your Data

- Create the desired report in the Trade Desk My Reports platform for the required date range:
    - In the Trade Desk platform, go to REPORTS > My Reports
    - Select Basic Performance Stats. If you breakdown the data by location, select Geo Insights. These are found in the Standard Report Templates.
- Next, process the relevant Data Stream in Marketing Cloud Intelligence for the same date range.
- Create a Report/Table Widget/Pivot Table within Intelligence containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the data in Marketing Cloud Intelligence to the Basic Performance Stats. If you selected a Location Breakdown, compare the data in Intelligence to the Geo Insights reports.