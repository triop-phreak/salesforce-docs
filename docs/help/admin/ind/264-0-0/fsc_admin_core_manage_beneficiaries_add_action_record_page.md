---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3101bed956b71bcb7fd64bc10d4f601f66e79e6c74b0a28d37002a6f94a92f06
title: Add the Manage Beneficiaries Action to the Account Page for Wealth Banking Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_manage_beneficiaries_add_action_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_manage_beneficiaries_add_action_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 193ab401ae7b3a9d7b1f7ec6113706207e67cd20665b0fe18bc4731c98cbf726
description: To give your users quick access to the Manage Beneficiaries Omniscript, add the Manage Beneficiaries action launcher component to the account page layout.
products:
  - Financial Services
release: "264"
---
# Add the Manage Beneficiaries Action to the Account Page for Wealth Banking Service Process

To give your users quick access to the Manage Beneficiaries Omniscript, add the Manage Beneficiaries action launcher component to the account page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116491e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116491e57 ">To add an action to the account page:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116491e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Account, and then select **Account**.
3. Click **Lightning Record Pages**, and select **Account Record Page**.
4. Click **Edit**.
5. On the Components tab, add **Action Launcher** to the record page.
6. In the properties pane, select the action launcher deployment that you created when you [created the Manage Beneficiaries action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_manage_beneficiaries_create_action.htm&release=264.0.0&type=5 "Create an Action Launcher deployment that uses the service process template to give your users quick access to the Manage Beneficiaries Omniscript. If you already have an action launcher deployment, add the Manage Beneficiaries Omniscript to it.") [Create a Manage Beneficiaries Action for Wealth Banking Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_manage_beneficiaries_create_action.htm&release=264.0.0&type=5 "Create an Action Launcher deployment that uses the service process template to give your users quick access to the Manage Beneficiaries Omniscript. If you already have an action launcher deployment, add the Manage Beneficiaries Omniscript to it.").
7. Save your changes.
8. Add Investment Financial Account to the corresponding account.
    1. From the Action Launcher, go to **Financial Accounts**.
    2. To create a financial account, select **Investment Account**.
        
        Make sure to add **Source System Identifier** and set the primary owner as the person account created in the previous step. If the Source System ID field isn't present, you must add it manually.