---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdfdaceaa3450a73b668a9608a7337fea8ea7c21e5768d9804facfed43e08574
title: Google Ads Manager API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_gadsmgr.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_gadsmgr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97dc1b8dfce57d6b2c3af46a39c66dabed4c57d30921c0ee334d45fabaf28fc2
description: Google Ad Manager, formerly known as DoubleClick for Publishers (DFP).
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Google Ads Manager API Connector

Google Ad Manager, formerly known as DoubleClick for Publishers (DFP).

- **Channel**: Display
- **Data Lag**: 1 day

## Details

The best practice is to map Google Ads Manager data to a workspace that is dedicated specifically to publisher data. Avoid mapping sell-side data, and buy-side data in the same Workspace. Mapping sell-side data in a different Workspace allows you to apply specific settings to that type of data only, for example, publisher terminology (cost to revenue, media buy to placement, etc.)

## Extended Properties

- Country Breakdown - After the Country breakdown is chosen, creative and video data won’t be pulled from Google Ads Manager.
- Browser Breakdown - After the Browser breakdown is chosen, creative and video data won't be pulled from Google Ads Manager.
- Get Creative Level Data - This retrieves creative data from Google Ads Manager as long as the Get Conversions Data checkbox is selected, it includes the following fields: Creative Click URL, Creative Format, Creative Key, Creative Name, Creative Size.
- Get Conversions Data - This retrieves conversion data from DFP, it includes the following fields: Conversion Tag Category, Conversion Tag Key, Conversion Tag Name, Post Click Conversions, Post Click Revenue, Post Impression Conversions, Post Impression Revenue, Total Conversions.
- Get Rich Media Metrics - This retrieves Rich Media Metrics from Google Ads Manager it includes the following fields: Rich Media Backup Images, Rich Media Display Time, Rich Media Expansion Time, Rich Media Full Screen Impressions, Rich Media Interactive Impressions.