---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 300d9251f09c7b4bf0ad365accb9d6935e1d56e8edf970c8fb4d7fd4d0598629
title: Create a Sales Channel Notification Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_app_sales_create_a_sales_channel_notification_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_app_sales_create_a_sales_channel_notification_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6d8b857e176e3b868288b2e6c2bd108af718cfa36b6b91adb6dea526d6b4cd7
description: Set up notification types to accompany sales channel notification flows.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Create a Sales Channel Notification Type

Set up notification types to accompany sales channel notification flows.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18929e51">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18929e51 ">To create sales channel notification types:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18929e51 ">Manage Flow</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18929e51 ">&nbsp;</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18929e51 ">&nbsp;</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter notifications, and then select **Custom Notifications**.
    
    The notification type can use only the Opportunity or Account objects with sales channels.
2. Select **New**, select the Slack tile, and then click **Next**.
3. Name your notification, select the object your notification is about, and then click **Next**.
4. Select the distribution app for your notification, and then click **Next**.
5. Enter a title for your notification content.
6. Enter the text of your notification.
7. To add a button to your notification, click **Add Button**.
    
    You can select up to three.
8. Click **Done**.

#### See Also

- [Sales Cloud for Slack Notification Flows Reference](https://help.salesforce.com/s/articleView?id=slack.slack_app_sales_notifications_flow_reference.htm&release=264.0.0&type=5 "Sales Cloud for Slack notifications are sent using Flow Builder. When you turn on Sales Cloud for Slack, we add a flow to Salesforce for each Sales Cloud for Slack notification. First, review the available notifications and choose the ones that you want to activate for your Sales Cloud for Slack users. Next we show you how to activate the flows that you chose.")