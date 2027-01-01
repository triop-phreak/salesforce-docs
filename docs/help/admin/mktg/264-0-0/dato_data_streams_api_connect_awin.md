---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d90bfc8c37291c5d7d9570c41c35e4bb20877cc94fc5f022c6847b6b4f2fffae
title: AWIN API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_awin.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_awin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6837a89c6e4f800f46bd1aed545e5442ce83ba330e33242a0a0a5c83dfe8e7cb
description: AWIN is a global affiliate marketing network that delivers marketing solutions for advertisers, agencies, and publishers around the world.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# AWIN API Connector

AWIN is a global affiliate marketing network that delivers marketing solutions for advertisers, agencies, and publishers around the world.

- Channel: Affiliate
- Data Stream Type: Ads
- Data Lag: 1 Day

## Prerequisites

- To connect to AWIN, you need a valid AWIN username and API Key. To retrieve your API Key:
    - Visit [https://ui.awin.com/awin-api](https://ui.awin.com/awin-api) or click the API credentials link in your user menu.
    - On the following page, enter the password you use to log into AWIN.
    - Click **Show my API token** to create and display your personal token, which is easily copied to the clipboard.

## Details

With the AWIN connector you can pull one of these reports:

Select the requested report in the **Report Type** dropdown.

- Creative Report
- Transaction Reporting Date Type
- Validation Reporting Date Type
- Publishers Performance Report

## General Setup

After entering your credentials, select the relevant Account and Advertisers you want to retrieve data for. Leave the Advertisers field empty if you want to pull data for all advertisers.

## Extended Properties

- TimeZone - Select the time zone that matches your AWIN account settings.
- Region - Select the region that matches your AWIN account settings.
- Reporting Date Type- Select the date type you want to pull data for. There are two date types that you can choose from:
    - Transaction - This is the default date type, and is based on the date on which the transactions took place.
    - Validation - This is based on the date on which the commission payment was validated.

## QA Your Data

- Create the desired report in the AWIN platform for the required date range. Next, process the relevant Data Stream in Marketing Cloud Intelligence for the same date range.
- Create a Report/Table Widget/Pivot Table within Intelligence containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.