---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd8023fd3500dcccba1ae4afac105a84347993666ebf0befcfbb627fa8698148
title: Changed Connect in Apex Output Classes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_connect_in_apex_output_classes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_in_apex_output_classes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60904b78f8a8ce2372ae385461cb7d3ee8d258139828caf9de4afd4b1037f69a
description: These output classes have changes.
products:
  - Cross Cloud
release: "264"
---
# Changed Connect in Apex Output Classes

These output classes have changes.

## Salesforce CMS

`ConnectApi.ManagedContentDocument`

This output class has this new property.

- `source`—Source of the managed content.

`ConnectApi.ManagedContentFolderSummary`

This output class has these new properties.

- `name`—Name of the managed content folder.
- `path`—Path of the managed content folder relative to the workspace root.

`ConnectApi.ManagedContentVariant`

This output class has these new properties.

- `deliveryUrls`—Delivery channels that produce a public delivery URL for the media (image) content, each paired with its absolute URL.
- `source`—Source of the managed content.