---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e817e75dbfd45baa3196a834905ba07764a959c780640475ac4010418829d79d
title: New and Changed Connect REST API Resources in Life Sciences Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lifesciences_connect_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lifesciences_connect_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3519c87aa9f1e6d09ff1337d579e0a16ac2048df24a38213b33734f7ac2e45ab
description: Connect REST APIs help customers, and partners integrate with Salesforce software and UIs.
products:
  - Cross Cloud
release: "264"
---
# New and Changed Connect REST API Resources in Life Sciences Cloud

Connect REST APIs help customers, and partners integrate with Salesforce software and UIs.

## New Connect APIs

Retrieve pricing waterfall data for multiple line items in a single request

Make a POST request to the new resource: `/connect/core-pricing/waterfalls/retrieve`

New request body: WaterfallDownloadInputRepresentation

New response body: WaterfallDownloadOutputRepresentation

#### See Also

- [_Salesforce Developer Guide:_ Waterfall Download (POST)](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/connect_resources_waterfall_download.htm)