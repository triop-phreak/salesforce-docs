---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7d574c8fd33b2405d59f68b46652ac6ab4c7147446252cc2706a72618634a9b
title: Convertr API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_convertr.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_convertr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad40841c21454bfc9f7f9355c096da3ff25c20e9e6b514e50f06e8e3f79e469a
description: Convertr is a Customer Acquisition Management Platform helping publishers, brands, and agencies improve their leads and the business model that generates them.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Convertr API Connector

Convertr is a Customer Acquisition Management Platform helping publishers, brands, and agencies improve their leads and the business model that generates them.

- **Channel**: Lead Management
- **Data Stream Type**: Ads, Conversion Tag, CRM, CRM Leads, Generic
- **Data Lag**: 0 Days

## Prerequisites

Provide the following credentials:

- Username
- Password
- Client ID
- Client Secret
- Sub Domain - This is the Convertr subdomain you received for using the Convertr platform.

## Details

- The Convertr API retrieves the Lead Export report.
- This connector retrieves data according to the date the lead was updated, this means that if you select January 1 to February 1 in Marketing Cloud Intelligence Data Pipelines, then you’re retrieving Leads that were updated during this timeframe (and not created during this period).

## Extended Properties

- Data Stream Type - Select the Data Stream Type into which to map the data. You can map into the following Data Stream Types: Ads CRM CRM Leads Conversion Tag Generic.