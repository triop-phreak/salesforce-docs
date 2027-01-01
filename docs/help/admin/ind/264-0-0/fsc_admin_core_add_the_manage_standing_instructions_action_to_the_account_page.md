---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0a272fba17f204f717a80005549207ce73b5d51ab3c3a1fc4675a55bc1db060
title: ​​Add the Manage Standing Instructions Action to the Account Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_the_manage_standing_instructions_action_to_the_account_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_manage_standing_instructions_action_to_the_account_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 993540444df144965184f7e6ab6a15148c837fce16613eb9bd6625b16434c4b4
description: Add the Manage Standing Instructions Action Launcher component to the account page layout to give your users quick access to the Manage Standing Instructions Omniscript.
products:
  - Financial Services
release: "264"
---
# ​​Add the Manage Standing Instructions Action to the Account Page

Add the Manage Standing Instructions Action Launcher component to the account page layout to give your users quick access to the Manage Standing Instructions Omniscript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d211264e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d211264e57 ">To add action to the account page:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d211264e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Account, and then select **Account**.
3. Click **Lightning Record Pages** and select **Account Record Page**.
4. Click **Edit**.
5. In the Components tab, add **Action Launcher** to the record page.
6. In the properties pane, in the Action Launcher Deployment, select the action launcher deployment that you created when you [created the Manage Standing Instructions action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_wealth_manage_standing_instructions_action.htm&release=264.0.0&type=5 "Create an Action Launcher deployment that uses the service process template to give your users quick access to the Manage Standing Instructions Omniscript.  If you have an existing Action Launcher deployment, add the Manage Standing Instructions Omniscript to it.").
7. Save your changes.

#### See Also

- [Salesforce Trailhead: Build a Custom Record Page for Lightning Experience and Salesforce Mobile App](https://trailhead.salesforce.com/content/learn/modules/lightning_app_builder/lightning_app_builder_recordpage)