---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dee9954a87001fc7a736d9a0204ba8cfc382422f8f01e6e2679da062533b987a
title: Amazon Attribution API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_amznattrib.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_amznattrib.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfc832009c546783adaf9de6a7c7d7d25bfb5da8f04b4c104e25a6b9e05df479
description: Amazon Attribution is a platform that gives marketers insights into how their non-Amazon marketing channels across search, social, video, and display impact shopping activity and sales performance on Amazon.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Amazon Attribution API Connector

Amazon Attribution is a platform that gives marketers insights into how their non-Amazon marketing channels across search, social, video, and display impact shopping activity and sales performance on Amazon.

- Channel: Web Analytics
- Data Stream Types:
    - Web Analytics
- Data Lag: 1 Day

## Prerequisites

To connect to the Amazon DSP API, you need a valid Username and Password.

## General Setup

After entering your credentials, select the relevant profile and advertisers you want to retrieve data for. You must specify at least one advertiser and up to 15 advertisers per data stream.

## QA Your Data

- Create the desired report in the Amazon Attribution platform for the required date range.
- Next, process the relevant Data Stream in Marketing Cloud Intelligence for the same date range.
- Create a Report/Table Widget/Pivot Table within Marketing Cloud Intelligence containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.