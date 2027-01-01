---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca274be0ad39430d441246f616b0d9f958df4feb2f1144d4e2388eb4e8aa5db6
title: ​​Add the Update Billing Frequency Action to the Account Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_std_updt_bill_freq_add_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_updt_bill_freq_add_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ec6281d197f8e874bff08271f3f254f81849be9ca39bab3b1fd5bafbf874e79
description: Add the Update Billing Frequency action launcher component to the account page layout to give your users quick access to the Update Billing Frequency Omniscript.
products:
  - Financial Services
release: "264"
---
# ​​Add the Update Billing Frequency Action to the Account Page

Add the Update Billing Frequency action launcher component to the account page layout to give your users quick access to the Update Billing Frequency Omniscript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113030e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113030e71 ">To add an action to the account page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113030e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Account, and then select **Account**.
3. Click **Lightning Record Pages** and select **Account Record Page**.
4. Click **Edit**.
5. In the Components tab, add **Action Launcher** to the record page.
6. In the properties pane, in the Action Launcher Deployment, select the action launcher deployment name that you created when you [created the Update Billing Frequency action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_updt_bill_freq_create_action.htm&release=264.0.0&type=5 "Create an action launcher deployment that uses the service process template to give your users quick access to the Update Billing Frequency Omniscript. If you have an existing action launcher deployment, add the Update Billing Frequency Omniscript to it.").
7. Save your changes.