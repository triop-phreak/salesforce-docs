---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12a0b2fad6026a2eb4393ec65165e1b93f6e7f2dbb43052deb0e74615a9b8482
title: Add Recovery Costs to a Repossession Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_add_recovery_costs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_recovery_costs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be67dc8fa9ad5294ce8f5f39de4329a961a3bd357474c4cd07422499d940428c
description: Capture what it costs to recover a vehicle, itemized by allocation, so the total shows on the repossession item's Collateral tab.
products:
  - Automotive
release: "264"
---
# Add Recovery Costs to a Repossession Item

Capture what it costs to recover a vehicle, itemized by allocation, so the total shows on the repossession item's Collateral tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11580e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11580e63 ">To add recovery costs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11580e63 ">Industries Repossession Management</td>

          </tr>
        </tbody>
      </table>

Cost Books and their Cost Book Entries must already be set up in your org.

1. On the Repossession Item, click **Add Repossession Item Cost**.
2. Select the Cost Book, and set the Type and Status for the cost record.
3. Add a cost-allocation line item: enter Name and select Type, then select the Cost Book Entry. Product and Cost populate from it.
4. To add another allocation, click **Add More**, and repeat.
5. Click **Submit**.

Salesforce creates the Repossession Item Cost record, and its total cost contributes to the total recovery cost for the repossession item. See [Recovery Cost Tracking for Repossession Items](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_recovery_cost_tracking.htm&type=5&language=en_US).