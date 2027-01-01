---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99c557dc33584d8ebed37fb4d62b6b17c7f31d7994f7c7d6f7f1ccea56438ffa
title: Add a Member List to a Rebate Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_add_member_list_to_program.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_add_member_list_to_program.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7dc9b1810e8ed1b0c64b4a676674384dc86d7202a6ee7a9e4b19c073b100b12
description: Enroll multiple members in a rebate program. Add an Accounts list view to a rebate program through the Members related list.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Add a Member List to a Rebate Program

Enroll multiple members in a rebate program. Add an Accounts list view to a rebate program through the Members related list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47714e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47714e66 ">To add a member list to a program</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47714e66 ">Rebate Management Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. On a Rebate Program record, click ![the corresponding dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/user_rebates_add_member_list_to_program.png), and select **Add Member List**.
2. Provide these details.
    
    1. Account List View: Search and select the required account list view to add all accounts in the list view as members.
    2. Member Status: Status of the enrolled members. Valid values are `Active` and `Inactive`.
    
    Payouts are calculated only for active members.
3. Click **Save**.
    
    You receive an in-app notification after all the accounts in the list view are added as members.