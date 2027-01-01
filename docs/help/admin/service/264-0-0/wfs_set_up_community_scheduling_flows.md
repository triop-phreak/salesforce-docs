---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d667f5fc81878a5de9385b24bfb8d1e5f3c37167437977611d42db8dc2d1a6e
title: Set Up the Community Scheduling Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_set_up_community_scheduling_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_set_up_community_scheduling_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f82d936c8f3356b89c53c8d6b02f061ea7823337d9fb851b39c4fad1c12f9cb1
description: Clone the shipped scheduling flow so you can activate it, make it available to community users, and run it in the inbound context.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Set Up the Community Scheduling Flows

Clone the shipped scheduling flow so you can activate it, make it available to community users, and run it in the inbound context.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22168e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22168e64 ">To set up community scheduling:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22168e64 ">Customize Application AND Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22168e64 ">To let community users schedule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22168e64 ">Workforce Scheduling for Community Users permission set</td>

          </tr>
        </tbody>
      </table>

1. Clone the **Schedule New Appointment** flow. In the clone, set the flow's context input to **inbound** so the flow runs the self-service path for signed-in users.
2. Clone the modification flow that handles reschedule and cancel. Set its context input to **inbound**.
3. Activate each cloned flow.