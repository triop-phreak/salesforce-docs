---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57c0c72f7358c1caf567518e1ad8c05ec5f30e34f4836c3d1bbb49c45232c738
title: Add the Lock or Unlock Card Action to the Account Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_the_lock_or_unlock_card_action_to_the_account_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_lock_or_unlock_card_action_to_the_account_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a36a810675242f83ed69a7ceb14e170affd56e5c5888a88d35c73eaaae098803
description: To give your users quick access to the Lock or Unlock Card Omniscript, add the Lock or Unlock Card action launcher component to the account page layout.
products:
  - Financial Services
release: "264"
---
# Add the Lock or Unlock Card Action to the Account Page

To give your users quick access to the Lock or Unlock Card Omniscript, add the Lock or Unlock Card action launcher component to the account page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d261598e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d261598e57 ">To add an action to the account page:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d261598e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Account, and select **Account**.
3. Click **Lightning Record Pages**, and select **Account Record Page**.
4. Click **Edit**.
5. On the Components tab, add **Action Launcher** to the record page.
6. In the properties pane, select the action launcher deployment that you created when [you created the Lock or Unlock Card action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_lock_or_unlock_card_action.htm&release=264.0.0&type=5 "Create an Action Launcher deployment that uses the service process template to give your users quick access to the Lock or Unlock Card Omniscript. If you already have an action launcher deployment, add the Lock or Unlock Card Omniscript to it.").
7. Save your changes.

#### See Also

- [Salesforce Trailhead: Build a Custom Record Page for Lightning Experience and Salesforce Mobile App](https://trailhead.salesforce.com/content/learn/modules/lightning_app_builder/lightning_app_builder_recordpage)