---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f7d2a070b08a36b33ff11908c7530379bf8b33a043e9ab7f40bfa42e260007b
title: Manage the Time Frame in Sales Channel Notification Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_app_sales_modify_notification_time_frame.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_app_sales_modify_notification_time_frame.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21807dd9369e7627fdf6442571724766463d9094d31a630dcbf8efbf0bee1034
description: Sales channels send automated messages on a preconfigured time frame. This time frame is preconfigured on the three flows we provide with Sales Cloud for Slack. To use a different time frame, you modify the notification flow.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Manage the Time Frame in Sales Channel Notification Flows

Sales channels send automated messages on a preconfigured time frame. This time frame is preconfigured on the three flows we provide with Sales Cloud for Slack. To use a different time frame, you modify the notification flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18793e27">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18793e27 ">To modify the time frame in notification flows:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18793e27 ">Manage Flow</td>
          </tr>
        </tbody>
      </table>

You change the time frame for a sales channel notification flow only in a cloned flow, where you also modify the message in the notification.

You can modify the time frame in our three notification flow templates.

- Send Slack Notification for Approaching Opportunity Close Date
- Send Slack Notification When Opportunity Next Step Is Unchanged
- Send Slack Notification When Opportunity Stage Is Unchanged

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Select the notification flow template you cloned.
3. Under Resources, select **#DaysBeforeCloseDate**.
    
    The number of days you enter in #DaysBeforeCloseDate must match the number of days you entered into the notification message when creating a notification type.
4. Edit the Default Value to the number of days you want.
5. Click **Done**.
6. Save this flow as a new flow or a new version.

#### See Also

- [Create a Sales Channel Notification Type](https://help.salesforce.com/s/articleView?id=slack.slack_app_sales_create_a_sales_channel_notification_type.htm&release=264.0.0&type=5 "Set up notification types to accompany sales channel notification flows.")
- [How Does a Sales Channel Work?](https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_how_does_a_sales_channel_work.htm&release=264.0.0&type=5 "Check out what a sales channel looks like and how it can help you and your sales team keep selling directly from Slack.")
- [Best Practices for Creating Sales Channels](https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_sc_best_pract.htm&release=264.0.0&type=5 "To avoid introducing duplicate channels and ensure that the channels you create are easy to find, follow these best practices before you start creating channels.")