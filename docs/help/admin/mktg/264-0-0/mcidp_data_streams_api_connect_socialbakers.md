---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7c4101fd8a0c72f64f52e94b2038ad41b5c280dae9b1c6a5da9a06ad0ea0010
title: Socialbakers API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_socialbakers.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_socialbakers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0222de696afa85d38d1e0c5e7608cf4a08d091679636e905a3b8bed91983b12
description: The Socialbakers platform is an AI-powered social media marketing company offering social media analysis on Facebook, Instagram, Twitter, YouTube, LinkedIn, Google+, VK, and Pinterest. With this new integration, Socialbakers users can retrieve their owned accounts data across different social media platforms.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Socialbakers API Connector

The Socialbakers platform is an AI-powered social media marketing company offering social media analysis on Facebook, Instagram, Twitter, YouTube, LinkedIn, Google+, VK, and Pinterest. With this new integration, Socialbakers users can retrieve their owned accounts data across different social media platforms.

- **Channel**: Social
- **Data Stream Type**: Social Object
- **Data Lagging**: 1 day

## Prerequisites

To connect to the Socialbakers API, you need a valid Token and Secret Key. The token and secret key are linked to a specific user of a Socialbakers Suite account. Contact support@socialbakers.com to get yours.

## General Setup

After entering your credentials, select the relevant accounts and social profiles you want to retrieve data for. Leave the social profiles selection empty to retrieve all profiles.

## Extended Properties

- Get Insights Metrics - Select this checkbox to retrieve insights metrics in addition to the data retrieved by the API by default. Note that these metrics are available only for your Instagram and Facebook pages.

## How to QA Your Data

- Create the desired report in the Socialbakers platform for the required date range.
- Next, process the relevant Data Stream in Marketing Cloud Intelligence Data Pipelines for the same date range.
- Create a Report/Pivot Table within Marketing Cloud Intelligence Data Pipelines containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.