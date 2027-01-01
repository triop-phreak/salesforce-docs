---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 849711f2e237a452aa6d9de4f7db0b0bda58f2c714d9262dbb298309d05b0c9d
title: Activate the Notification Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_activate_the_notification_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_activate_the_notification_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b6f6b74b0cadd24a5d0cf1b9b0c1b5acb2c0f91fcf0160e011dc35b3f131126
description: Ensure that subflow references resolve correctly by turning on the emergency callout flows in a specific sequence.
products:
  - Energy and Utilities
release: "264"
---
# Activate the Notification Flows

Ensure that subflow references resolve correctly by turning on the emergency callout flows in a specific sequence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Energy &amp; Utilities - Growth, Field Service for Energy &amp; Utilities, and Contractors for Energy &amp; Utilities</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d83463e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83463e72 ">To configure flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83463e72 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and select **Flows**.
2. Confirm that the **Send Emergency Callout Notifications** flow is active. No action is needed if the flow is already active.
3. Locate and select the **Expire Emergency Callout Attempt** flow.
    1. Click **Save As** to create a flow record.
    2. Enter the flow details and save your changes.
    3. Activate your flow.
4. Locate and select the **Initiate Call Out** flow.
    1. Click **Save As** to create a flow record.
    2. Enter the flow details and save your changes.
    3. Activate your flow.