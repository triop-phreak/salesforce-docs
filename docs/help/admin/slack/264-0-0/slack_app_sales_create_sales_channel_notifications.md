---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ff5bf5031bc6a5473c49d332bb65e535cb181cdbaf3426c92dad09a2dee7b25
title: Customize the Message of a Sales Channel Notification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_app_sales_create_sales_channel_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_app_sales_create_sales_channel_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01aae24bd60d456b03637694883e17ced9edb67f05c499bf6e6a109cf94b4002
description: You can create sales channels in Slack from the Sales Cloud for Slack app. After creating the sales channel, open it and invite members. These channels send automated messages on a timeline you customize or in response to changes in records. You can change the message they send out by modifying notification types and the flows that send them.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Customize the Message of a Sales Channel Notification

You can create sales channels in Slack from the Sales Cloud for Slack app. After creating the sales channel, open it and invite members. These channels send automated messages on a timeline you customize or in response to changes in records. You can change the message they send out by modifying notification types and the flows that send them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions
              </p>
              <p style="margin-bottom:0;">Available in: Slack (where approved by a workspace admin)</p>
            </td>
          </tr>
        </tbody>
      </table>

Before modifying sales channel notifications, create a notification type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16591e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16591e52 ">To create sales channel notification types:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16591e52 ">Manage Flow</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16591e52 ">&nbsp;</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16591e52 ">&nbsp;</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Select a notification flow template to modify.
3. In the Auto-Layout mode of the flow, add an Action element next to the Send Notifications element.
4. Select **Notifications** in the Filter by menu, and then search for the notification type you want, or choose one from the list.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_important.png)
    
    Important Notification types are hard-bound to an object such as Account or Opportunity. If you create a notification type to use in a flow, make sure the new notification type is for the same object.
5. Define the inputs for the recipients and record references in the new action.
    
    You can copy and paste data from the old action into the new.
6. Click **Done**.
7. Delete the old element.
8. Save this flow as a new flow, and then click **Activate**.

Keep your teams updated with messages you create on the schedule you want.

#### See Also

- [Sales Cloud for Slack Notification Flows Reference](https://help.salesforce.com/s/articleView?id=slack.slack_app_sales_notifications_flow_reference.htm&release=264.0.0&type=5 "Sales Cloud for Slack notifications are sent using Flow Builder. When you turn on Sales Cloud for Slack, we add a flow to Salesforce for each Sales Cloud for Slack notification. First, review the available notifications and choose the ones that you want to activate for your Sales Cloud for Slack users. Next we show you how to activate the flows that you chose.")
- [Create a Sales Channel Notification Type](https://help.salesforce.com/s/articleView?id=slack.slack_app_sales_create_a_sales_channel_notification_type.htm&release=264.0.0&type=5 "Set up notification types to accompany sales channel notification flows.")