---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec24d77fd0e5b34f2c793c5639a5772f9f4cccc7df84448a7b2874aed1bc7d08
title: Activate the Send Notification Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_activate_the_send_notification_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_activate_the_send_notification_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22fd0b4534976ff98117ef0daa546a8b35561c36cae8d120ff819eb581e488fd
description: Enable the automated trigger that sends notifications to Slack when bulk site data is uploaded to a multisite quote.
products:
  - Energy and Utilities
release: "264"
---
# Activate the Send Notification Flow

Enable the automated trigger that sends notifications to Slack when bulk site data is uploaded to a multisite quote.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d76166e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76166e70 ">To manage flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76166e70 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and select **Flows**.
2. Locate and select the **Site Bulk Upload: Send Notifications** record-triggered flow template.
3. Click **Save As** to create a new flow record.
4. Enter the flow details and save your changes.
5. Activate your flow to enable the notification logic.