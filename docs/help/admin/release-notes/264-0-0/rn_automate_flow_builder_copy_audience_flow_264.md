---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3dada1d28a5207fb336add5c2889e381da3a5362235faced16253449b5e15249
title: Copy an Audience Flow Without Disrupting Live Campaigns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_builder_copy_audience_flow_264.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_copy_audience_flow_264.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acd27dbb6a28a7c34e24b14fa8d39b12726d76620538b829a2c83db1849b6975
description: Save an audience flow as a copy. Choose whether to duplicate associated emails, SMS, WhatsApp, and RCS messages or link to the originals. You can also copy segments and list trigger definitions, giving each duplicate flow an independent starting point. Previously, duplicating a flow reused the same assets, so edits to the copy could inadvertently alter live campaigns.
products:
  - Cross Cloud
release: "264"
---
# Copy an Audience Flow Without Disrupting Live Campaigns

Save an audience flow as a copy. Choose whether to duplicate associated emails, SMS, WhatsApp, and RCS messages or link to the originals. You can also copy segments and list trigger definitions, giving each duplicate flow an independent starting point. Previously, duplicating a flow reused the same assets, so edits to the copy could inadvertently alter live campaigns.

**Where:** This change applies to Lightning Experience in Starter Suite, Marketing Cloud Growth, and Marketing Cloud Advanced editions.

**How:** In Flow Builder, select **Save as New Flow**, then choose which asset types to duplicate or link under Select Objects to Copy. Emails, SMS, and other content are copied by default. Segments are linked by default to conserve your org's asset limits. Before creating copies, Flow Builder validates that your org has sufficient quota for the selected asset types. Elements in the duplicate flow automatically link to the newly created assets.

#### See Also

- [_Salesforce Help_: Flow Limits and Considerations](https://help.salesforce.com/s/articleView?language=en_US&id=flow_considerations.htm&type=5)