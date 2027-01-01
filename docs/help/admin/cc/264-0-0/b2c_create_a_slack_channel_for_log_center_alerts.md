---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bed5be8a8b0b4dbec30f833c7441531de2073281447fdce39802c2fe740fb602
title: Create a Slack Channel for Log Center Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_a_slack_channel_for_log_center_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_slack_channel_for_log_center_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 775d66efffa3e78ebd64a46145f30b6f8ede6cfa1c9a6e92c032719f81e2abec
description: To keep your teams aligned during incidents, set up Slack notifications in B2C Commerce.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Slack Channel for Log Center Alerts

To keep your teams aligned during incidents, set up Slack notifications in B2C Commerce.

1. In your Slack workspace, create an incoming webhook and copy the URL. See [Sending messages using incoming webhooks](http://google.com/url?q=https://docs.slack.dev/messaging/sending-messages-using-incoming-webhooks/&sa=D&source=docs&ust=1781175543711587&usg=AOvVaw3AQPcwgpbVzaTPa6wxTPaG).
2. In the Log Center, on the Alerts tab, go to **Notification Channel Configurations**.
3. Click **Create Configuration**.
4. For Type, select **Slack**.
5. Select at least one realm that can use the channel.
    
    A notification channel must be assigned to at least one realm. The selected realms control where you can use the channel. Admin and support roles control who can configure or manage it.
6. Enter your webhook URL, and then click **Save Configuration**.