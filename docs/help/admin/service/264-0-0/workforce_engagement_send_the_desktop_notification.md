---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20f7b73d7dad5ffb53c6f423a9efe25fa416764ee0d2d572509cee303702c450
title: Send the Desktop Notification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_send_the_desktop_notification.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_send_the_desktop_notification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c6432b49a56cd9cd1361fe9ee14ef9189c3d48a1663e2a23c498528bdf75f4f
description: Create desktop notifications using a flow.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Send the Desktop Notification

Create desktop notifications using a flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Workforce Engagement</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96106e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96106e69 ">To edit flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96106e69 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. Add an Action element, and select **Send Custom Notification**.
2. Specify these details:
    
     
    | Field | Value |
    | --- | --- |
    | Label | Send Custom Notification |
    | Custom Notification Type ID | `Get Notification ID > Id` |
    | Recipient IDs | `NotificationRecipients` |
    | Notification Title | `NotificationTitle` |
    | Notification Body | `NotificationBody` |
    | Target ID | `{!$Record.ServiceResource}` |
    
    This sends the desktop notification to the selected user when the Decision conditions are met.
3. Save the flow.
4. Name the Flow `Out of Adherence Slack Trigger`.