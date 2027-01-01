---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 423891c4aae345d54870ed7408e851c38c1b2314b870f8d93ab1fe99e70a04b3
title: Basis by Centro API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_basis.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_basis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 038641a15a8bce32f673d27d4d5f1dace0678b68eabc42a46d92e26f1c062e87
description: Basis by Centro is a provider of enterprise software for digital advertising organizations. Its technology platform, Basis, is the first of its kind SaaS advertising solution unifying programmatic and direct media buying, along with workflow automation, cross-channel campaign planning, universal reporting, and business Intelligence Data Pipelines.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Basis by Centro API Connector

Basis by Centro is a provider of enterprise software for digital advertising organizations. Its technology platform, Basis, is the first of its kind SaaS advertising solution unifying programmatic and direct media buying, along with workflow automation, cross-channel campaign planning, universal reporting, and business Intelligence Data Pipelines.

- **Channel**: Display
- **Data Stream Type**: Ad
- **Data Lag**: 1 Day

## Prerequisites

To connect to the Centro connector, you need a valid Client ID and Client Secret.

## General Setup

After entering your credentials, select the relevant Advertiser you want to retrieve data for. Select the Brands you want to retrieve data for. If you want to retrieve data for all the advertisers leave this field empty.

## QA Your Data

- Create the desired report in the Centro platform for the required date range.
- Next, process the relevant Data Stream in Marketing Cloud Intelligence Data Pipelines for the same date range.
- Create a Report/Pivot Table within Intelligence Data Pipelines containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.