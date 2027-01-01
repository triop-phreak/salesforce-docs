---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd358a6c72a79a3320eff12076f8e38f948cb8b7427b3bdfece9afc8eef31b7f
title: Get a Slack Token for B2C Commerce Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_slack_bot_token.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_slack_bot_token.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 894030e3d0db45c8a2d47d2c0a7c943faae40186ccba3ab80c678d98404ed8e1
description: To connect Slack to Business Manager, get a Slack bot token, also known as a Bot User OAuth Token, for your workspace.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Get a Slack Token for B2C Commerce Alerts

To connect Slack to Business Manager, get a Slack bot token, also known as a Bot User OAuth Token, for your workspace.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. In your web browser, go to [https://api.slack.com/apps](https://api.slack.com/apps) and log in to your Slack account.
2. Click **Create New App**.
3. In the **Create an app** page, select **From an app manifest**.
4. Select your workspace and click **Next**.
5. Click the **YAML** tab.
6. Use this file, and replace the `name`, `description`, `background_color`, `display_name`, and `always_online` fields.
    
    ```
    _metadata:
      major_version: 1
      minor_version: 1
    display_information:
      name: your_new_bot
      description: SFCC ECommerce Bot
      background_color: "#2d9c0b"
    features:
      bot_user:
        display_name: ECommerce Bot
        always_online: false
    oauth_config:
      scopes:
        bot:
          - groups:read
          - channels:read
          - chat:write
          - chat:write.public
          - team:read
    ```
    
    `display_name` is the name that your bot uses to send messages.
7. Click **Next**, and then click **Create**.
8. Select **Install to Workspace** and click **Allow**.
9. In the app homepage under **Features**, select **OAuth & Permissions**.
10. The **OAuth & Permissions** page lists your token under **Bot User OAuth Token**. Use this token when you connect your Slack workspace to Business Manager.

After getting your Slack token, [connect Slack to Business Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_connect_slack_to_business_manager.htm&release=264.0.0&type=5 "To send alerts and notifications directly to Slack channels, connect your Slack workspaces to Business Manager.") and then [configure alerts for your site](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_alerts_for_your_site.htm&release=264.0.0&type=5 "Set up notifications for your organization in Business Manager and Slack. Configure updates, such as security vulnerabilities, campaign and promotion updates, or site alerts, to appear on your Business Manager homepage. You can also send updates directly to your Slack workspaces.").

#### See Also

- [B2C Commerce Site Alerts](https://help.salesforce.com/s/articleView?id=cc.b2c_site_alerts.htm&release=264.0.0&type=5 "Business Manager alerts you when you need to complete a task or review a notification. Access these alerts in the Business Manager sidebar or in Slack channels.")