---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fbb7e06033993f81b783b628f64605fe0a1082ee83b3eb52cb2e6a3772c3771
title: Create a Microsoft Teams Channel for Log Center Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_a_microsoft_teams_channel_for_log_center_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_microsoft_teams_channel_for_log_center_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ed85856e55b90fdf1451ccb26ced26daf5c6b4809e6cea366d55b84a0503a0b
description: In B2C Commerce, use a Microsoft Teams notification channel to send Log Center alerts to a Teams chat or channel through a Power Automate workflow.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Microsoft Teams Channel for Log Center Alerts

In B2C Commerce, use a Microsoft Teams notification channel to send Log Center alerts to a Teams chat or channel through a Power Automate workflow.

Create a Power Automate workflow that receives an HTTP request and posts the request body as an Adaptive Card in the target Teams chat or channel. Copy the generated workflow URL.

1. In Log Center, go to Alerts and select **Notification Channel Configurations**.
2. Click **Create Configuration**.
3. Enter a name and an optional description for the channel.
4. For Type, select **Microsoft Teams**.
5. Select at least one realm that can use the channel.
    
    A notification channel must be assigned to at least one realm. The selected realms control where you can use the channel. Admin and support roles control who can configure or manage it.
6. Paste the Power Automate workflow URL in the **Secret** field.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)
    
    Important Keep the workflow URL secure. It’s a credential for the workflow. Don’t share it in tickets, chat messages, source control, or screenshots.
7. Select **Save Configuration**.
8. When you create or edit a supported Log Center alert, including an anomaly detector, select the Microsoft Teams notification channel.
    
    Microsoft Teams supports anomaly detector alerts and other supported Log Center alert types when Microsoft Teams delivery is turned on for the environment.

Log Center sends the alert details to the configured workflow, which posts an Adaptive Card in Microsoft Teams for each alert state. See [How Notification Channels Respond to Alert States](https://help.salesforce.com/s/articleView?id=cc.b2c_how_notification_channels_respond_to_alert_states.htm&release=264.0.0&type=5 "How a notification channel in B2C Commerce responds to an alert is based on the alert state. An anomaly detection alert fires once when an anomaly is detected and doesn’t track whether a condition persists or is cleared.").

If you replace or recreate the workflow, then update the notification channel configuration with the new URL.