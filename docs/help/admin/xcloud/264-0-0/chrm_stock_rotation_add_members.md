---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32ec76952f6d11e75c6d85a0d5f7e2648d286662b2daa91f39036ed1b2debc0c
title: Add Stock Rotation Incentive Program Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_stock_rotation_add_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_stock_rotation_add_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fe2577c53a793985522615ac0c58a6ef3e1721291401d5d2ffa066d7c0be61b
description: Channel Partner Managers can enroll partners to stock rotation programs by creating Rebate Program Member records. Add partners who get the stock rotation rebates to a stock rotation program as accounts.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Add Stock Rotation Incentive Program Members

Channel Partner Managers can enroll partners to stock rotation programs by creating Rebate Program Member records. Add partners who get the stock rotation rebates to a stock rotation program as accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Stock Rotation enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30005e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30005e63 ">To enroll a Stock Rotation Program Member:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30005e63 ">Stock Rotation Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. On a Rebate Program record, on the Members related list of the Related tab, click **Add Member**.
2. Find and select the account of the partner to enroll.
3. Select a status for the member being enrolled.
4. Enter an alias for the account.
    
    If you don’t enter a name, the account name is used as the member’s name.
5. If you don’t want to calculate payouts for the member, enable **Skip Payout Calculation**.
6. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note Make sure all members are in Active status for the program to run successfully.