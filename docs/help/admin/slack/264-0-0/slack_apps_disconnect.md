---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f840de916998513498b55293f8887330e84b52ca4f4dcdabb2c69359ff5c2a5f
title: Disconnect Slack from Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_disconnect.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_disconnect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43ab59134ccb82ebbafbbe7a9838cdcdcc95cd66f950141f406af72b19c2a455
description: This page covers the admin procedures for disconnecting a Slack app from Salesforce and removing Salesforce user mappings and associations from a Slack app.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Disconnect Slack from Salesforce

This page covers the admin procedures for disconnecting a Slack app from Salesforce and removing Salesforce user mappings and associations from a Slack app.

Disconnect a user's Salesforce account from Slack by deleting the user mapping. This action disconnects all Slack apps from the Salesforce account. To disconnect Slack from Salesforce, complete these steps.

1. In Salesforce, click the user icon in the upper right corner to open the user profile menu.
2. Select **Settings**.
3. In the navigation panel, select **Slack User Mappings**.
4. Open the menu for the Slack user, and select **Delete**.
5. In the confirmation box, select **Delete**.

## Remove a Slack app from a Workspace

Delete a Slack app from a workspace to remove all user mappings and Salesforce association with the app. This is useful if you want to connect the app to a different org or reset mappings. To remove an app, complete these steps.

1. In Slack, on the About tab of the app, click **Configuration**.
2. In the Slack Marketplace in your browser window, select **Remove App**.
3. In the confirmation box, click **Remove App**.