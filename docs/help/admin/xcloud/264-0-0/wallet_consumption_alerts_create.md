---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c37c7bc1e772265468a9cd103bea38678d39bce1989df0d88568120ef1028330
title: Configure and Activate the Consumption Threshold Alerts Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_consumption_alerts_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_alerts_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2629a3d8609f07957ef5f72dd5f8616a9f9f3bba2770565e05f3f2c9515294a1
description: Quickly configure consumption thresholds alerts using the provided Consumption Threshold Alerts template. Alerts trigger only for consumption cards with active entitlements.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Configure and Activate the Consumption Threshold Alerts Flow

Quickly configure consumption thresholds alerts using the provided Consumption Threshold Alerts template. Alerts trigger only for consumption cards with active entitlements.

Before you begin:

- Confirm the Default Workflow User isn't set to the Integration User. Be sure to select an active user who has a verified email address. See Salesforce Help: [Identify Your Salesforce Org’s Default Workflow User](https://help.salesforce.com/s/articleView?id=platform.workflow_defaultuser.htm&language=en_US&type=5) for details.
- Be sure to activate the flow in only a production org with Digital Wallet. You can't activate or run the flow in a sandbox because Digital Wallet invocable actions aren't supported in sandbox environments.

The template is pre-configured to send notifications to users who are assigned the **System Administrator** profile. It also comes with a set of recommended threshold values that trigger the alerts. However, you have options to modify the behavior of the consumption alerts flow. See “Understand the Flow Logic” in [Manage Consumption Threshold Alerts and Notifications](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_alerts_manage.htm&release=264.0.0&type=5 "Configure Digital Wallet Consumption Threshold Alerts flow to get a usage notification when your org’s usage exceeds specified thresholds.") for more information about the flow’s default behaviors.

- To change the recipients, see [Change Who Gets Consumption Threshold Alerts](https://help.salesforce.com/s/articleView?id=xcloud.wallet_change_who_gets_threshold_alerts.htm&release=264.0.0&type=5 "By default, the Digital Wallet Consumption Threshold Alerts flow sends notifications to all users who are assigned the System Administrator profile. However, you can change the flow behavior to send notifications to users who belong to a public group or are assigned a specific permission set.").
- To change thresholds for all cards, see [Change a Percentage Threshold for all Cards](https://help.salesforce.com/s/articleView?id=xcloud.wallet_change_percentage_threshold_all_cards.htm&release=264.0.0&type=5 "Learn how to change a usage threshold your org has to reach before the Consumption Threshold Alerts flow sends notifications.").
- To change thresholds for one specific card, see [Change a Consumption Threshold for a Specific Card](https://help.salesforce.com/s/articleView?id=xcloud.wallet_change_threshold_specific_card.htm&release=264.0.0&type=5 "Learn how to configure the Digital Wallet Consumption Threshold Alerts flow to only send notifications when a specific card reach a certain usage threshold.").
- To add Slack notifications, see [Configure Slack Notifications about Consumption Thresholds](https://help.salesforce.com/s/articleView?id=xcloud.wallet_enable_slack_notifications.htm&release=264.0.0&type=5 "Configure Digital Wallet Consumption Threshold Alerts flow to send notifications about your org's usage to Slack.").

You can make some minor modification to the flow in the default template. If the default behavior works for you, no further configuration is necessary, and you can just save and activate the flow.

1. In Setup, find and select **Flows**.
2. Click **New Flow**, then find and select Consumption Threshold Alerts template.
3. (Optional) Change the schedule when the flow runs.
    
    If you leave the default schedule, the flows runs at the next available scheduled interval.
    
    ![The Consumption Alerts flow with the Schedule action highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-alerts-schedule-change.png)
    
    If the default behavior works for you, save and activate the flow. Skip to step [6](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_alerts_create.htm&release=264.0.0&type=5).
4. (Optional) Change the profile in which to send notifications.
    
    By default, the Consumption Threshold Alerts flow sends notifications to users who are assigned the out-of-the-box System Administrator profile.
    
    1. Select the Get System Administrator Profile element.
    2. Delete the System Administrator value, then enter the name of the profile to use.
    
    In this example, users who are assigned the Financial Operations profile receive notifications when thresholds are crossed.
    
    ![The Get System Administrator action selected and the name value changed to Financial Operations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-alerts-profile-change.png)
5. (Optional) Modify the thresholds that trigger alerts.
    
    The template indicates to trigger an alert whenever usage crosses 50%, 70%, 80%, 85%, 90%, 95%, or 100% of a consumption card’s purchased entitlement. Delete or add thresholds as desired.
    
    In this example, alerts are triggered when the usage for all consumption cards crosses 75%, 90%, and 100%.
    
    ![The Assign Thresholds action highlighted with the values for the thresholds changed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-alerts-thresholds-change.png)
6. Click **Save**, then **Activate**.