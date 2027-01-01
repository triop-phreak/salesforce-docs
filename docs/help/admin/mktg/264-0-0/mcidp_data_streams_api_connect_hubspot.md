---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1791751ac89c2bdb7cd67e70d16a2637e04d2e17d1caf99e219303e93c5ccb8b
title: Hubspot API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_hubspot.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_hubspot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e03b6123f8bc0b09c61077e012ca20b480acb1e8d9fedd01c05421a95fcf8ad5
description: Hubspot is a marketing automation tool, Marketing Cloud Intelligence Data Pipelines currently supports only Email Marketing data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Hubspot API Connector

Hubspot is a marketing automation tool, Marketing Cloud Intelligence Data Pipelines currently supports only Email Marketing data.

- **Channel**: Email Marketing

## Prerequisites

Hubspot Credentials

## Details

- Data is retrieved at the Campaign and Email Subject level
- The measurements in Hubspot are all LIFETIME measurements
- Since the report available in Hubspot displays only the most current data, you won’t be able to reprocess past dates in Hubspot streams. Processing past date retrieves the most current data.
- To validate your data go to 'Email' section under the 'Content' tab, then navigate to the 'Analyze' section, scroll down to the second segment under 'Email Performance' and switch to the 'Campaigns' view. You can validate the data at the overview level or look into a specific campaign.
- Be aware when validating the data that having more than one Campaign with the same Email Subject affects the data view.