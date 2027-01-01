---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d52998a1c82d5ce11558e1dffabd4e54337c9cb7f92d8cb04e86c296dd8e6229
title: Request the Shift Management Install
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_shift_mgmt_request_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_shift_mgmt_request_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05aea41b7854ecf610a3ffde6d10dbdb81b9e28c4f31261122ff22891112851c
description: "Salesforce admin task: Send a request to install the Shift Management app in Slack."
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Request the Shift Management Install

Salesforce admin task: Send a request to install the Shift Management app in Slack.

1. From Setup, in the Quick Find box, enter Slack, and then select **Slack Apps with Seamless Authentication**.
2. Open the row menu for Shift Management, and select **Request Install**.
3. Optionally, change the app display name and bot display name.
    
    Both names are Shift Management by default.
4. Click **Send Request**.

The app status changes to Pending Approval. For more about app statuses, see [Manage Slack Apps with Seamless Authentication](https://help.salesforce.com/s/articleView?id=slack.slack_seamless_auth_apps.htm&release=264.0.0&type=5 "Add Salesforce-built Slack apps to your Slack workspace and track them so teams can work in Slack without a custom setup or a separate sign-in.").

After the Slack admin approves the request, the status changes to Active in Slack.