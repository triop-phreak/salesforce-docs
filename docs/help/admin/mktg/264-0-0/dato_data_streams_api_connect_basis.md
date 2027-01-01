---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 453d2929765340303e1c9e182cb48661520fbc95b30f6b375ef53702715abe41
title: Basis by Centro API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_basis.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_basis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 220d5e3ebc8570deda0b0b0374f596ebd5ec5d5fa9303cd32cf244a3f7b4edd8
description: Basis by Centro is a provider of enterprise software for digital advertising organizations. Its technology platform, Basis, is the first of its kind SaaS advertising solution unifying programmatic and direct media buying, along with workflow automation, cross-channel campaign planning, universal reporting, and business intelligence.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Basis by Centro API Connector

Basis by Centro is a provider of enterprise software for digital advertising organizations. Its technology platform, Basis, is the first of its kind SaaS advertising solution unifying programmatic and direct media buying, along with workflow automation, cross-channel campaign planning, universal reporting, and business intelligence.

- Channel: Display
- Data Stream Type: Ad
- Data Lag: 1 Day

## Prerequisites

To connect to the Centro connector, you need a valid Client ID and Client Secret.

## General Setup

After entering your credentials, select the relevant Advertiser you want to retrieve data for. Select the Brands you want to retrieve data for. If you want to retrieve data for all the advertisers leave this field empty.

## QA Your Data

- Create the desired report in the Centro platform for the required date range.
- Next, process the relevant Data Stream in Marketing Cloud Intelligence for the same date range.
- Create a Report/Table Widget/Pivot Table within Intelligence containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.