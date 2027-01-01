---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61f86ac55e64ef7c66a878317f1acabaaccc5604b3708a2053911b827413f03a
title: View Fulfillment Step History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_view_fulfillment_step_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_view_fulfillment_step_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a4355c4d6bcf575bc260691db62001b1071a2de873efa1dcaf49790b33d3301
description: Monitor the changes to a fulfillment step, such as status modifications, on its detail page by using the Fulfillment Step History related list.
products:
  - Revenue Cloud
release: "264"
---
# View Fulfillment Step History

Monitor the changes to a fulfillment step, such as status modifications, on its detail page by using the Fulfillment Step History related list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d231404e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d231404e43 ">To view the fulfillment step history:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d231404e43 ">
              <p>Fulfillment Designer </p>
              <p>OR</p>
              <p style="margin-bottom:0;">DRO Admin User</p>
            </td>
          </tr>
        </tbody>
      </table>

Whenever a user changes a standard or custom field, the system logs an entry in the Fulfillment Step History related list, irrespective of the order's status. Each entry captures the date and time of the change, the affected field, the user who made the change, and the specific details of the change.

1. From the App Launcher, find and select **Fulfillment Steps**.
2. Select a step to view its details and history.![Fulfillment Step History](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/dro_fulfillment_step_history_2.png)