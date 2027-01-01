---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fa8318f3d8529898a3802fb98c39082ba4687ad6e09849be93af5a6c0e1a178
title: Add the Initiate Vehicle First Notice of Loss Action to the Policy Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_vehicle_fnol_add_action_policy_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_vehicle_fnol_add_action_policy_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38d777fb23f03add037d174b04817a47f7c30a830b0833f4e41c32e74c129352
description: To enable your users to quickly access the Initiate Vehicle First Notice of Loss Omniscript, add the Initiate Vehicle First Notice of Loss action launcher to the policy record page layout.
products:
  - Financial Services
release: "264"
---
# Add the Initiate Vehicle First Notice of Loss Action to the Policy Record Page

To enable your users to quickly access the Initiate Vehicle First Notice of Loss Omniscript, add the Initiate Vehicle First Notice of Loss action launcher to the policy record page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70668e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70668e57 ">To add an action to the policy page:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70668e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Insurance Policy, and then select **Insurance Policy**.
3. Click **Lightning Record Pages**, and select **Insurance Policy Record Page**.
4. Click **Edit**.
5. On the Components tab, add **Action Launcher** to the record page.
6. In the properties pane, select the action launcher deployment that you created when you [created the Initiate Vehicle First Notice of Loss Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_vehicle_fnol_create_action.htm&release=264.0.0&type=5 "Create an action launcher deployment that uses the service process template to give your users quick access to the Initiate Vehicle First Notice of Loss Omniscript. If you already have an action launcher deployment, add the Initiate Vehicle First Notice of Loss Omniscript to it.").
7. Save your changes.