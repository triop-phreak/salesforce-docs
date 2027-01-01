---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c06ff5fc388cfa85315059fa7b4d2537529b44cc931b36a57f7623890b6830d
title: Facebook Public (Competitive) API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_fbpublic.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_fbpublic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f283312a5cd6b9dd44fa6efcd0745b78284062537f6a63ebd5e5fe10b1c56f73
description: The Facebook Public Connector retrieves public data such as page likes, post reactions etc.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Facebook Public (Competitive) API Connector

The Facebook Public Connector retrieves public data such as page likes, post reactions etc.

- **Channel**: Social, Competitive

## Prerequisites

Valid Facebook user & password

## Details

- Not all fields are mapped automatically. If you wish to include a certain field that's not mapped by default, use Manual Mapping.
- Since the Facebook Public Connector retrieves public data such as page likes, post reactions etc. validate your data by comparing it to these values for the relevant element you’re tracking on the Facebook platform.
- All the measurements in the Facebook Public Connector are LIFETIME measurements.
- Since the Connector retrieves only the current date's data, you won’t be able to reprocess past dates in Facebook Public streams.

## Extended Properties

- Enter the Facebook Pages you want to track. You can enter up to 5 pages separated by a comma. You can use both page IDs and page names.
- The page name can be copied from the URL.