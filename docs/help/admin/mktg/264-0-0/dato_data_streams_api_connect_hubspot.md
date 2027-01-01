---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30ce5ab8d826fc674be9ee9edb7d59638e50442e0f9cd420dd5d1fb0687e9d6e
title: Hubspot API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_hubspot.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_hubspot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e02c582aaba24a09fb5dda0ce8e170d619e0260055964d2bdc24a8fb3b3a1037
description: Hubspot is a marketing automation tool, Marketing Cloud Intelligence currently supports only Email Marketing data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Hubspot API Connector

Hubspot is a marketing automation tool, Marketing Cloud Intelligence currently supports only Email Marketing data.

- Channel: Email Marketing

## Prerequisites

Hubspot Credentials

## Details

- Data is retrieved at the Campaign and Email Subject level
- The measurements in Hubspot are all LIFETIME measurements
- Since the report available in Hubspot displays only the most current data, you won’t be able to reprocess past dates in Hubspot streams. Processing past date retrieves the most current data.
- To validate your data go to 'Email' section under the 'Content' tab, then navigate to the 'Analyze' section, scroll down to the second segment under 'Email Performance' and switch to the 'Campaigns' view. You can validate the data at the overview level or look into a specific campaign.
- Be aware when validating the data that having more than one Campaign with the same Email Subject affects the data view.