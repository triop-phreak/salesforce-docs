---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fee6f327b36e2aff840c4f1387479da185aac71e57425aa83a2003b5fcfca6b
title: Activate the Multisite Quote Notification Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_activate_the_notification_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_activate_the_notification_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d9116ca9219a920b9d1ff76f9c06e962d9c24cf557c6300bee1870c056d5e79
description: Enable the automated trigger that sends notifications to Slack when quote operations are completed or encounter errors.
products:
  - Energy and Utilities
release: "264"
---
# Activate the Multisite Quote Notification Flow

Enable the automated trigger that sends notifications to Slack when quote operations are completed or encounter errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d62156e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62156e72 ">To manage flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62156e72 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Locate and select the **(EU) Multisite Quote Notification** record-triggered flow template.
3. Click **Save As** to create a new flow record.
4. Click **Activate** to enable the notification logic.