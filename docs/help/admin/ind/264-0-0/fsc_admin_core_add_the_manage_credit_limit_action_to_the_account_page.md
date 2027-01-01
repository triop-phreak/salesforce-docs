---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 709341371ad045ccc5db4f6d90ec4905ed1c21b800df35aa31643a32695ea9b1
title: ​​Add the Manage Credit Limit Action to the Account Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_the_manage_credit_limit_action_to_the_account_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_manage_credit_limit_action_to_the_account_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91db3c482de41eb58a309ff59d1e8e67e59cc2575a8ae71dd34a20887a5a37d2
description: Add the Manage Credit Limit Action Launcher component to the account page layout to give your users quick access to the Manage Credit Limit Omniscript.
products:
  - Financial Services
release: "264"
---
# ​​Add the Manage Credit Limit Action to the Account Page

Add the Manage Credit Limit Action Launcher component to the account page layout to give your users quick access to the Manage Credit Limit Omniscript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52253e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e57 ">To add an action to the account page:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Account, and then select **Account**.
3. Click **Lightning Record Pages** and select **Account Record Page**.
4. Click **Edit**.
5. In the Components tab, add **Action Launcher** to the record page.
6. In the properties pane, in the Action Launcher Deployment, select the action launcher deployment that you created when you [created the Manage Credit Limit action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_manage_credit_limit_action.htm&release=264.0.0&type=5 "To give your users quick access to the Manage Credit Limit Omniscript, create an Action Launcher deployment that uses the service process template.  If you have an existing Action Launcher deployment, add the Manage Credit Limit Omniscript to it.").
7. Save your changes.

#### See Also

- [Salesforce Trailhead: Build a Custom Record Page for Lightning Experience and Salesforce Mobile App](https://trailhead.salesforce.com/content/learn/modules/lightning_app_builder/lightning_app_builder_recordpage)