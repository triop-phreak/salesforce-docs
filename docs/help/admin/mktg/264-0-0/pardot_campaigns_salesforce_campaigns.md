---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc531a5ec19d3ee4e5ffff93bf9560cef084f7e1b2c35430307c946437af38c4
title: Salesforce Campaigns in Account Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_campaigns_salesforce_campaigns.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_campaigns_salesforce_campaigns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 309cfbb960e25d8068934805dbe247327b303c5bb4697b91fdd6c031aa1e54a5
description: You can sync campaigns to Salesforce to display them in Account Engagement with campaign members and statuses. You can also add prospects to Salesforce campaigns from Account Engagement.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Salesforce Campaigns in Account Engagement

You can sync campaigns to Salesforce to display them in Account Engagement with campaign members and statuses. You can also add prospects to Salesforce campaigns from Account Engagement.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note This information doesn’t apply to business units using Connected Campaigns.

Salesforce campaigns don’t have a one-to-one relationship with Account Engagement campaigns. You can set up campaigns in both systems, but all prospects in a Salesforce campaign aren’t automatically added to an Account Engagement campaign and vice versa.

An Account Engagement campaign refers to the first marketing campaign that the prospect interacted with, similar to a source field. A Salesforce campaign is more like as a multitouch campaign. Prospects can be related to many Salesforce campaigns at one time with different statuses in each one.

To see Salesforce campaigns in Account Engagement, open the Campaigns page and scroll to the Salesforce campaign table. You can filter the table to view active, inactive, and deleted campaigns.

To add prospects to an active Salesforce campaign, use the Add to Salesforce Campaign action in automation rules, segmentation rules, completion actions, and engagement programs.