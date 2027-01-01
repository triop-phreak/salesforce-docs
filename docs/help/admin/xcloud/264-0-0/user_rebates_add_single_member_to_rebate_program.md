---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68e37fc77d296819b938bee505b9d9e855f0e37f3f683d2bbf090a1944845342
title: Add a Single Member to a Rebate Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_add_single_member_to_rebate_program.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_add_single_member_to_rebate_program.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f260c7ea8954111043789143be85569f502393ab9f648c8ffa7e67418085035
description: Add one account at a time to a rebate program and specify member details.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Add a Single Member to a Rebate Program

Add one account at a time to a rebate program and specify member details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12089e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12089e66 ">To add a member to a program</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12089e66 ">Rebate Management Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. On a Rebate Program record, click **Add Member** on the Members related list of the Related tab.
    
    Or, from App Launcher, enter Rebate Program Members, and then select **Rebate Program Members**.
2. Provide the following details.
    1. Account: Search and select the account to be enrolled as a member of the rebate program.
    2. Member Status: Select a status for the member being enrolled.
    3. Name: Enter an alias for the account. If you don’t enter a name, the account name is used as the member’s name.
    4. Ship-To Account: Select the customer account to which the member must sell to get special benefits for a ship-and-debit rebate program.
    5. Skip Payout Calculation: Select the checkbox if you don’t want to calculate payouts for the member.
3. Click **Save**.