---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f21e49ead86f8d1d483a657cf0866e2d79b0b1b92bca69ce2c7031b47a95d3bc
title: Add a Member List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_add_member_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_add_member_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4f77d14a168244f99225e2faa98a326e4b5b91671385eceeeefb84d5ae543a9
description: Enroll multiple members in a rebate program. Add an Accounts list view to a rebate program through the Members related list.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Add a Member List

Enroll multiple members in a rebate program. Add an Accounts list view to a rebate program through the Members related list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24115e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24115e63 ">To add a member list to a program</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24115e63 ">Rebate and Accrual Management Advanced Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. On a Rebate Program record, click, and select **Add Member List**.
2. Provide these details.
    - Account List View: Search and select the required account list view to add all accounts in the list view as members.
    - Member Status: Status of the enrolled members. Valid values are Active and Inactive. Accruals are calculated only for active members.
3. Click **Save**.

You receive an in-app notification after all the accounts in the list view are added as members.