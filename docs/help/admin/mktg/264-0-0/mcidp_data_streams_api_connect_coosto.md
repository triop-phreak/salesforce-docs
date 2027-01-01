---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9141840c39e9274b5b5daa843b77a7bea585926db2b26f7ba01239494223ee5
title: Coosto API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_coosto.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_coosto.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73b4bc9e95467b3b48876d06bc198cdefb7ba47d3745eee00ef22fbd6ec2eb93
description: Coosto is a social media monitoring tool.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Coosto API Connector

Coosto is a social media monitoring tool.

- **Channel**: Social
- **Data Lag**: 1 Day

## Prerequisites

Provide the following credentials:

- Valid user & password
- A paying account in Coosto

## Details

- API service in Coosto is a paid service, that can be purchased complementary to a Coosto Enterprise license. For the API connection to work, you must have a paying account in Coosto.
- There are 2 payment plans according to the number of requests available per 10 minutes, a request is translated into a query in Marketing Cloud Intelligence Data Pipelines. For each query, data is retrieved for the last 30 days.
- Custom Measurements are used in the Coosto connector's mapping:
    - Social Page Custom Measurement 10 is mapped to the 'Post' Measurement in Coosto
    - Social Page Custom Measurement 11 is mapped to the 'Sentiment' Measurement in Coosto
- You should change these measurements’ Display name for a more convenient use and display.
- For the Sentiment Measurement mentioned previously to aggregate correctly, its aggregation method should be changed to average. This is done in the measurements sub tab, in the Aggregation column.
- If Social Page Custom Measurements 10 & 11 are already mapped in the Workspace, note that the changes to their display name and aggregation method affects all their appearances in the Workspace. If this is the case map the 'Post' and 'Sentiment' Measurements to a different custom measurement, via manual mapping.