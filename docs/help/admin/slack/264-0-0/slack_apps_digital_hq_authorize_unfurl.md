---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75f3cfc9fd8170c68ffd2265b150cbc0286d2b8dddf57db4382c0edc3ae9e9d4
title: Authorize Unfurling Links that Show Record Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_digital_hq_authorize_unfurl.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_digital_hq_authorize_unfurl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5170753dfd5677b2909f3e824619256cd8060643781745facf3b98c57fb82884
description: Set up authorization to preview Salesforce record data in unfurled links when users share any salesforce.com or force.com URL. Once authorization is enabled, Slack users can access record data directly from any unfurled link pointing to a record home page in the connected Salesforce org.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Authorize Unfurling Links that Show Record Data

Set up authorization to preview Salesforce record data in unfurled links when users share any salesforce.com or force.com URL. Once authorization is enabled, Slack users can access record data directly from any unfurled link pointing to a record home page in the connected Salesforce org.

1. In a Slack message, paste a link that is registered as a salesforce.com or force.com domain. By default, details of a record aren’t visible.
    
    ![Slack Link with contact object. “Contact | Record Name is Restricted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/unfurl_hidden_record.png)
2. If the user hasn’t authorized the Salesforce for Slack app with Salesforce, a prompt is shown to the user to connect Salesforce for Slack to a Salesforce organization. Select **Connect** and then **Allow** to confirm authorization.
    
    ![Salesforce for Slack App. Hi there, it’s great to meet you! Connect the app to get started](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/unfurl_authorize.png)
3. Return to the original link and click **View in Slack**. The record details appear in a compact or Slack record layout based on your organization’s settings
    
    ![Slack Record Layout with contact object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/unfurl_record_details.png)