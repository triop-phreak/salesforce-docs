---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ca55189c7c865bcdde9187327dbb18a9042a48133cb926669f29d1f68109a3a
title: View API Usage Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/monitor_rate_limit_detail.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.monitor_rate_limit_detail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 126146261f3350dfaf5d0a11d3f18e235ba028d6b6cb1eb3fd7dad0d6c7010c0
description: You can view, edit, delete, or clone information about a API usage notification.
products:
  - Salesforce Platform
release: "264"
---
# View API Usage Notifications

You can view, edit, delete, or clone information about a API usage notification.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38870e75">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38870e75 ">To view, create, edit, or delete notifications:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38870e75 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

- Notification Recipient: The username for the person to whom the email notification is sent.
- Threshold: The percent of the usage limit that, when reached, triggers an email notification.
- Notification Interval (Hours): The frequency at which the notifications are sent. For example, if the notification interval is four hours, a notification is sent only if the last notification was sent at least four hours ago. Due to the asynchronous nature of the notification process, Salesforce can’t guarantee the notification interval.
- Created By: The user who created the notification request, and the time it was created.
- Modified By: The user who last edited the notification.

You can also create a new notification based on the values of the notification being displayed. Click **Clone** to create a new notification with the current values populated in the new notification. You can edit the values before saving.

#### See Also

- [Create an API Usage Notification](https://help.salesforce.com/s/articleView?id=platform.monitor_rate_limit_edit.htm&release=264.0.0&type=5 "On the API Usage Notifications page, you can supply the required values for a rate-limiting notification.")
- [Manage API Usage Notifications](https://help.salesforce.com/s/articleView?id=platform.monitor_rate_limit.htm&release=264.0.0&type=5 "When you create a request usage notification, you specify an administrator to receive an email notification whenever your organization exceeds a specified limit for the number of API requests made in a specified span of hours.")