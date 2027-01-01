---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64742084b89ffc674aa5283a6b7614708f9ae5d0dd8ef8f78fe956618a9db968
title: Configure Slack Notifications about Consumption Thresholds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_enable_slack_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_enable_slack_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a0d3770d4cf02c34e5c32055409dd1480621a52dbdb2626c8f2718b15a5e809
description: Configure Digital Wallet Consumption Threshold Alerts flow to send notifications about your org's usage to Slack.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Configure Slack Notifications about Consumption Thresholds

Configure Digital Wallet Consumption Threshold Alerts flow to send notifications about your org's usage to Slack.

1. Create a new flow with the Consumption Threshold Alerts template or open an existing Consumption Threshold Alerts flow to edit it.
2. With flow open, click the Create Alert and Notify action in the flow itself or click the element in the toolbox in the side panel to edit it.
3. Click the + icon directly below that element. Select Decision.
    1. Under Outcome Details, name the first outcome Alert Created.
    2. Set Resource to Outputs from Create Alert and Notify > isCreated.
    3. Set Operation to Equals.
    4. Set Value to GlobalConstant.True.
    5. Name the default decision path Alert Not Created.
    6. Add a label and name for the element.
4. Click the + icon directly below the Alert Created decision path. Select Wait for Amount of Time. Since the Send Slack Message action makes a callout, we need to commit the current transaction first.
    1. Set Amount of Time to 1 minute.
    2. Add a label and name for the element.
5. Click the + icon directly below the Wait element, then select **Action**.
    1. Choose the [Send Slack Message](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_send_message.htm&type=5&language=en_US) action.
    2. Configure the action.
6. To keep your changes, click Save.
    
    The original flow template stays the same.
7. To start notifications, click **Activate**.