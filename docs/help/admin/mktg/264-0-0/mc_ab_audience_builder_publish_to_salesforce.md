---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90d1ac26932cbc54cd6d94dccb35d5bce00812e9cf4320a5585e76eb29bb3396
title: Publish an Audience to Salesforce Data Extension Folder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ab_audience_builder_publish_to_salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ab_audience_builder_publish_to_salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4e5aeeb0dd4925520ef671b8c315b42678d78a53fc645eb0d75aad0d43d616f
description: Publish an audience of your subscribers to the Salesforce data extension folder so that you can use a user-initiated Salesforce send. Marketing Cloud Engagement receives only subscriber tracking data that’s returned from Salesforce. Subscribers without a Salesforce ID can’t send data back to Salesforce.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Publish an Audience to Salesforce Data Extension Folder

Publish an audience of your subscribers to the Salesforce data extension folder so that you can use a user-initiated Salesforce send. Marketing Cloud Engagement receives only subscriber tracking data that’s returned from Salesforce. Subscribers without a Salesforce ID can’t send data back to Salesforce.

1. On the Audiences page, click an audience, or click **Create New Audience**.
2. On the Filter tab, select **Salesforce** in the channel dropdown menu.
3. Filter and segment your audience, and then click the **Publish** tab.
4. Publish your audience.
    
    If you publish an audience with no audience criteria or segments, you publish the total amount of your subscribers. After you publish your audience, the system locks the channel of this audience. The audience always publishes to the Salesforce Data Extensions Audiences folder or shared Salesforce Data Extension folder.
5. Initiate the Salesforce Send. The Salesforce Send attempts to use the audience in the Salesforce Send folder.