---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9ba87144315540a9c542edc17ce5934c007ae1984d300ae02dc23cab3b47b0f
title: Create an Outbound Message Notification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/creating_workflow_om_notification_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.creating_workflow_om_notification_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b237f5eb8c62fc1db2947275d102ea90abd6943536ab0ae42d17bfa3bbce1807
description: You can request that up to five users receive a notification listing all outbound messages that have failed for at least 24 hours. A fresh notification is sent every 24 hours until you cancel the request.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create an Outbound Message Notification

You can request that up to five users receive a notification listing all outbound messages that have failed for at least 24 hours. A fresh notification is sent every 24 hours until you cancel the request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="creating_workflow_om_notification_requests__d2951e124"><a name="creating_workflow_om_notification_requests__d2951e124"></a><strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71197e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71197e73 ">To create an outbound message notification:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71197e73 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note If you don’t see the Outbound Message Notifications page, your org doesn’t have notifications for outbound messages enabled. Contact Salesforce to enable notifications for outbound messages.

1. From Setup, enter Outbound Message Notifications in the Quick Find box, then select **Outbound Message Notifications**.
2. Click **New**.
3. Enter a full username, or click the icon to select it from a list of usernames.
4. Save the request.