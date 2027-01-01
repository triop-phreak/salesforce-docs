---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d31d7ef78043693238e0ea8254d6832f3db876fe947db4926b3e44bde03aab19
title: Configure Autonomous Sourcing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_config_autosource.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_config_autosource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83174ab121565cff9b4573a4539750bfb70840a2138de7df4b23a1a915cb8f08
description: Automatically fulfill routine hardware requests by enabling autonomous sourcing. When active, the Sourcing Agent evaluates nearby inventory to generate fulfillment orders and product transfers in the background, eliminating manual intake review.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Configure Autonomous Sourcing

Automatically fulfill routine hardware requests by enabling autonomous sourcing. When active, the Sourcing Agent evaluates nearby inventory to generate fulfillment orders and product transfers in the background, eliminating manual intake review.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95067e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95067e72 ">IT Fulfiller:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95067e72 ">Hardware Asset Management, AND Read and Write on Service Requests</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95067e72 ">Inventory Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95067e72 ">Hardware Asset Management, AND Read and Write on Fulfillment Orders</td>

          </tr>
        </tbody>
      </table>

Turn on the org-level preference to allow the Sourcing Agent to auto-create fulfillment orders without manual user review.

1. From Setup, in the Quick Find box, enter Hardware Asset Management, and then select **Hardware Asset Management**.
2. Select **Enable Autonomous Sourcing**.
3. Turn on the preference.