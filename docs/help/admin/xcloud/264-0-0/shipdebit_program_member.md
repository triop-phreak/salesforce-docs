---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0566a1a46d2fa2a090ebccbee63672d238f0520fd901b2d4ac83fbce25b68aea
title: Add Ship and Debit Program Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shipdebit_program_member.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_program_member.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4efab6d5dc5a302484623dd62c6dc2f3687872e096372840536dbebf7ec60892
description: Rebate program managers can enroll partners and customers to ship and debit programs by creating Rebate Program Member records. Add partners, distributors, or dealers who get the ship and debit rebates to a ship and debit program as accounts. Specify ship-to partners and customers to whom distributors must sell products to get the ship and debit incentives as ship-to accounts.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Add Ship and Debit Program Members

Rebate program managers can enroll partners and customers to ship and debit programs by creating Rebate Program Member records. Add partners, distributors, or dealers who get the ship and debit rebates to a ship and debit program as accounts. Specify ship-to partners and customers to whom distributors must sell products to get the ship and debit incentives as ship-to accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Ship and Debit Process Management enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33652e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33652e66 ">To create a Ship and Debit Program Member</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33652e66 ">Ship and Debit Process Management Admin permission set</td>

          </tr>
        </tbody>
      </table>

Make sure that your Salesforce admin added the Ship To Account field to the Rebate Program Member page layout.

1. On a Rebate Program record, on the Members related list of the Related tab, click **Add Member**.
2. Find and select the account of the partner, distributor, or dealer to enroll.
3. Select a status for the member being enrolled.
4. Enter an alias for the account.
    
    If you don’t enter a name, the account name is used as the member’s name.
5. For Ship To Account, select the end-customer account to which the partner, distributor, or dealer must sell to get special benefits.
6. If you don’t want to calculate payouts for the member, enable Skip Payout Calculation.
7. Save your changes.
    
    ![A rebate program member](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/shipdebit_program_member.png)