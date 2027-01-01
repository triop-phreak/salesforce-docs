---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87a2417bba81131750f2db41b90b97dc26f6d9d1f2c45958e3220ab883f42c56
title: BrightEdge API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_brightedge.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_brightedge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4232661c93a536962edfafd0334b90913459f16569555b888f50e9511443e5b
description: BrightEdge is an SEO and content performance marketing platform, helping customers generate more organic traffic.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# BrightEdge API Connector

BrightEdge is an SEO and content performance marketing platform, helping customers generate more organic traffic.

- Channel: Search
- Data Stream Type:
    - Search Keywords
    - Web Analytics
    - Web Analytics Pages
    - Generic
- Data Lag: 1 Day

## Prerequisites

To connect to BrightEdge, you need a valid username and password with API permissions. To enable API for your user, contact your BrightEdge representative.

## General Setup

After entering your credentials, select the relevant Profile you want to retrieve data for.

## Extended Properties

- Data Stream Type - Select one of the available Data Stream Types you want to map your data to. You can only select one type of Data Stream Type in any given BrightEdge API Data Stream. You can map into the following Data Stream Types:
    - Search Keywords
    - Web Analytics
    - Web Analytics
    - Pages
    - Generic
- Report Type - Select the Report you want to pull. The following Reports are available for retrieval:
    - Keyword Group Performance
    - Keyword Performance

## QA Your Data

- Create the desired report in the BrightEdge platform for the required date range.
- Next, process the relevant Data Stream in Marketing Cloud Intelligence for the same date range.
- Create a Report/Table Widget/Pivot Table within Intelligence containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.