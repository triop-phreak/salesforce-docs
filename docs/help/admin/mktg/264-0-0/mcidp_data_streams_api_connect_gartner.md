---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c814cceaf9ac25d8cefc73a144126747c46634978e0dac6b15e1f96eb0f51af5
title: Gartner API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_gartner.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_gartner.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 560451ac5a602ff19926e0068a37cf1536f04b9eb8c92468842af085d6e888af
description: Gartner is a global research and advisory firm providing information, advice, and tools for leaders in IT, finance, HR, customer service and support, communications, legal and compliance, marketing, sales, and supply chain functions.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Gartner API Connector

Gartner is a global research and advisory firm providing information, advice, and tools for leaders in IT, finance, HR, customer service and support, communications, legal and compliance, marketing, sales, and supply chain functions.

- **Channel**: Search
- **Data Stream Type**: Search Keywords
- **Data Lag**: 1 day

## Prerequisites

In order to connect to Gartner connector, you need a valid username, password, and API key. Contact your Gartner representative to receive an API key.

## General Setup

After entering your credentials, select the relevant profile you want to retrieve data for. You can then select the channel you want to retrieve data for or leave the Channel box empty to retrieve data from all channels.

## QA Your Data

- Create the desired report in the Gartner platform for the required date range.
- Next, process the relevant Data Stream in Marketing Cloud Intelligence Data Pipelines for the same date range.
- Create a Report/Pivot Table within Marketing Cloud Intelligence Data Pipelines containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.