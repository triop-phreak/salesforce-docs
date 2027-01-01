---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4f95704bc1a1e4271c1ffb7ef56d8139749e572977632fe8f98dd2b36d2b028
title: Send B2C Commerce Alerts to a Slack Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_connect_slack_to_business_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_connect_slack_to_business_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b705497aa01a9dbc40377a5574137f0ddaab4fa175773c72f5f78c3267015487
description: To send alerts and notifications directly to Slack channels, connect your Slack workspaces to Business Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Send B2C Commerce Alerts to a Slack Workspace

To send alerts and notifications directly to Slack channels, connect your Slack workspaces to Business Manager.

Before setting up alerts, [get a Slack token](https://help.salesforce.com/s/articleView?id=cc.b2c_slack_bot_token.htm&release=264.0.0&type=5 "To connect Slack to Business Manager, get a Slack bot token, also known as a Bot User OAuth Token, for your workspace.") for your B2C org.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Operations** | **Notification Settings**.
3. On the **Slack** tab, click **Connect to Slack Workspace**.
4. Click **Next**.
5. Enter your workspace’s name and your Slack Bot token. Then click **Connect Workspace**.
6. Select Slack channels to receive notifications and click **Add**.
7. To add more channels from this workspace, click **Add Channels**.
8. To add another workspace, click **Connect Another Slack Workspace**.

#### See Also

- [B2C Commerce Site Alerts](https://help.salesforce.com/s/articleView?id=cc.b2c_site_alerts.htm&release=264.0.0&type=5 "Business Manager alerts you when you need to complete a task or review a notification. Access these alerts in the Business Manager sidebar or in Slack channels.")