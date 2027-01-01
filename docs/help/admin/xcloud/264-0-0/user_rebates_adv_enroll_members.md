---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bdac5d63f902334ca87b90e600c9f1c13cfabb2a12816d6f7c6f4f2567cd0e5
title: Enroll Members to a Rebate Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_enroll_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_enroll_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8c5ffa881b5704ee8eb0a77ba3d4b07fb1cb7aef53ef080b554fc80a4a4e4ab
description: Add partners, dealers, and distributors as members to a rebate program. Add Account records to a program to enroll members. Add one account at a time, or use an existing Accounts list view to enroll multiple members. You can enroll an account in multiple rebate programs. View the enrolled members on the Members related list of a rebate program record.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Enroll Members to a Rebate Program

Add partners, dealers, and distributors as members to a rebate program. Add Account records to a program to enroll members. Add one account at a time, or use an existing Accounts list view to enroll multiple members. You can enroll an account in multiple rebate programs. View the enrolled members on the Members related list of a rebate program record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note Ensure each member account has a value populated in the field you selected as the Source Matching Field on the Rebate Type (e.g., Account ID, Member Code). The Advanced engine uses this field to link Transaction Journals to members in Data Cloud.

- **[Add a Member List](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_add_member_list.htm&release=264.0.0&type=5)**  
    Enroll multiple members in a rebate program. Add an Accounts list view to a rebate program through the Members related list.
- **[Add a Single Member](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_add_single_member.htm&release=264.0.0&type=5)**  
    Add one account at a time to a rebate program and specify member details.