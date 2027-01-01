---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7cc587b9ab8481af89ef95ca5cf36b8352296b96daa3d0bf2ae760016c43cb3
title: Verizon Media API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_verizonmedia.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_verizonmedia.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b81c659b7a8359976cd25850bf728fb78145598bf8baf8c5b29dc846498950bb
description: Verizon Media, is an advertising platform that provides simplicity, flexibility and transparency to buying media, managing campaigns, and maximizing performance.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Verizon Media API Connector

Verizon Media, is an advertising platform that provides simplicity, flexibility and transparency to buying media, managing campaigns, and maximizing performance.

- Channel: Display
- Data Stream Type: Ads, Conversion Tag
- Data Lagging: 1 day

## Prerequisites

To connect to the Verizon Media DSP API, you must activate your API access via the DSP user interface. You need the client ID and secret to create the authentication in Marketing Cloud Intelligence.

## General Setup

Authenticate your account Enter the Client ID. Enter the Client Secret. Click **Save**. After entering your credentials, select the relevant profile you want to retrieve data for.

## Extended Properties

- Get Conversions - Select this checkbox to retrieve Conversion data in addition to the Delivery data retrieved by the API by default

## How to QA Your Data

- Create the desired report in the MediaMath platform for the required date range.
- Next, process the relevant Data Stream in Marketing Cloud Intelligence for the same date range.
- Create a Report/Table Widget/Pivot Table within Intelligence containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.