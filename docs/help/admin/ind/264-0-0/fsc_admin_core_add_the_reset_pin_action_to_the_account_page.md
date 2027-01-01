---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc98ce7908ae0ae0929cecba8bf72255ed2fc71254924693a273fafe653bde8b
title: Add the Reset PIN Action to the Account Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_the_reset_pin_action_to_the_account_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_reset_pin_action_to_the_account_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 401cea4d24c500ed3a835dcb2f36a536fed829c689999e53ebb9bf9952c68763
description: Add the Reset PIN action launcher component to the account page layout to give your users quick access to the Reset PIN Omniscript.
products:
  - Financial Services
release: "264"
---
# Add the Reset PIN Action to the Account Page

Add the Reset PIN action launcher component to the account page layout to give your users quick access to the Reset PIN Omniscript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40522e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40522e57 ">To add an action to the account page:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40522e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Account, and then select **Account**.
3. Click **Lightning Record Pages**, and select **Account Record Page**.
4. Click **Edit**.
5. On the Components tab, add **Action Launcher** to the record page.
6. In the properties pane, select the action launcher deployment that you created when you [created the Reset PIN action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_reset_pin_action.htm&release=264.0.0&type=5 "To give your users quick access to the Reset PIN Omniscript, create an Action Launcher deployment that uses the service process template.  If you have an existing action launcher deployment, add the Reset PIN Omniscript to it.").
7. Save your changes.

#### See Also

- [Salesforce Trailhead: Build a Custom Record Page for Lightning Experience and Salesforce Mobile App](https://trailhead.salesforce.com/content/learn/modules/lightning_app_builder/lightning_app_builder_recordpage)