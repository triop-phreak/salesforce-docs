---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdb9273a60767375d847a1294c81489e9db923ee6ba095f96a64068995ac75f5
title: Submit a Manage Standing Instructions Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_submit_a_manage_standing_instructions_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_submit_a_manage_standing_instructions_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd9414d8a5c47775d9850dd21d287d4dfed6d5ae11397b7f244654831623875a
description: Your service reps can capture and submit a Manage Standing Instructions request by using the Manage Standing Instructions OmniScript.
products:
  - Financial Services
release: "264"
---
# Submit a Manage Standing Instructions Request

Your service reps can capture and submit a Manage Standing Instructions request by using the Manage Standing Instructions OmniScript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d361119e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d361119e57 ">To submit an Manage Standing Instructions request:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d361119e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. On the Wealth Management app, select **Accounts**.
2. On the Accounts tab, search for and select the account name.
3. Click the **Manage Standing Instructions** quick action.
4. Select an account, and click **Next**.
5. To add a standing instruction, select **Add standing instruction**.
6. Enter the payment method, account details, payee details, and transaction details.
7. Choose the payment method depending on the transaction: EFT is an electronic transfer of funds between accounts. Wire transfers involve a direct, bank-to-bank transfer of funds. Journal enables users to transfer securities between brokerage accounts. Check payment involves the issuance of a physical check. If the account owner has a brokerage account with the same bank, select 1st Party Transfer. Else, select 3rd Party Transfer.
8. To cancel an instruction, select **Cancel standing instruction**, and then select the standing instruction that you want to cancel.
9. Review the changes, and click **Submit**.

A case is created in Salesforce for the Manage Standing Instructions request.