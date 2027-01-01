---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18d37739a78f8ad8df6094155c7b444eae1fb93d77946d49e11dfd4c779bbaab
title: Add the Report First Notice of Loss for Homeowners Action to the Policy Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_home_fnol_add_action_policy_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_home_fnol_add_action_policy_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8ef5c9a1870eeb4f2fe311ea97d3ea4ad162b467838f888561993fe6cde8d36
description: To enable your users to quickly access the Report First Notice of Loss for Homeowners Omniscripts, add the Report First Notice of Loss for Homeowners action launcher to the policy record page layout.
products:
  - Financial Services
release: "264"
---
# Add the Report First Notice of Loss for Homeowners Action to the Policy Record Page

To enable your users to quickly access the Report First Notice of Loss for Homeowners Omniscripts, add the Report First Notice of Loss for Homeowners action launcher to the policy record page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d201349e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201349e69 ">To add an action to the policy page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201349e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Insurance Policy, and then select **Insurance Policy**.
3. Click **Lightning Record Pages**, and select **Insurance Policy Record Page**.
4. Click **Edit**.
5. On the Components tab, add **Action Launcher** to the record page.
6. In the properties pane, select the action launcher deployment that you created when you [created the Report First Notice of Loss for Homeowners Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_home_fnol_create_action.htm&release=264.0.0&type=5 "Create an action launcher deployment that uses the service process template to give your users quick access to the First Notice of Loss for Homeowners Omniscript. If you have an existing action launcher deployment, add the First Notice of Loss for Homeowners Omniscript to it.").
7. Save your changes.