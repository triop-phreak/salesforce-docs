---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5990f33d77fbcf4da4875cb94a4b6b4f3a32885d92114a5090fa192a7e82781f
title: Add the Manage Card Usage Action to the Account Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_the_manage_card_usage_action_to_the_account_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_manage_card_usage_action_to_the_account_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fe3257103afec7d1f13f9950c2fc88ab1d54c6e10bbf4d15d606f9842dcbbf4
description: To give your users quick access to the Manage Card Usage Omniscript, add the Manage Card Usage Action Launcher component to the account page layout.
products:
  - Financial Services
release: "264"
---
# Add the Manage Card Usage Action to the Account Page

To give your users quick access to the Manage Card Usage Omniscript, add the Manage Card Usage Action Launcher component to the account page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112345e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112345e57 ">To add an action to the account page:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112345e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Account, and then select **Account**.
3. Click **Lightning Record Pages**, and select **Account Record Page**.
4. Click **Edit**.
5. On the Components tab, add **Action Launcher** to the record page.
6. In the properties pane, in Action Launcher Deployment, select the action launcher deployment that you [created when you created the Manage Card Usage action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_manage_card_usage_action.htm&release=264.0.0&type=5 "Create an Action Launcher deployment that uses the service process template to give your users quick access to the Manage Card Usage Omniscript.  If you have an existing action launcher deployment, add the Manage Card Usage Omniscript to it.").
7. Save your changes.

#### See Also

- [Salesforce Trailhead: Build a Custom Record Page for Lightning Experience and Salesforce Mobile App](https://trailhead.salesforce.com/content/learn/modules/lightning_app_builder/lightning_app_builder_recordpage)