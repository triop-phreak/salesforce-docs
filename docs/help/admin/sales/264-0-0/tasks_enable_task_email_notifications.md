---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f12a6c293805568fa50e4f72db0fc9e3270ddda5c95619c8c00c176fb7999836
title: Enable User Control of Email Notifications for Tasks in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tasks_enable_task_email_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tasks_enable_task_email_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46ef2f46cacc7325ed888225c35b5c41fffdbf3e1f349e7e28885888452eb42c
description: Display a setting that lets users decide whether to receive an email notification when assigned a task.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Enable User Control of Email Notifications for Tasks in Salesforce Classic

Display a setting that lets users decide whether to receive an email notification when assigned a task.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Personal</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109042e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e65 ">To enable email notifications for tasks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e65 ">Customize Application and Modify All Data</td>

          </tr>
        </tbody>
      </table>

This setting enables both email notifications and UNS notifications.

1. From Setup, enter Activity Settings in the Quick Find box, then select **Activity Settings**.
2. Select **Enable user control over task assignment notifications**.
3. Click **Submit**.

Notification emails aren’t sent for tasks that you assign to yourself; or for tasks that are assigned to another user with the status already set to **Completed**.

#### See Also

- [Considerations for Enabling User Control of Task Notifications](https://help.salesforce.com/s/articleView?id=sales.tasks_control_email_notifications_considerations.htm&release=264.0.0&type=5 "When the setting Enable user control over task assignment notifications is enabled in Activity Settings, users see the option Email me when someone assigns me a task in their personal settings. Both the setting and the option are enabled by default.")