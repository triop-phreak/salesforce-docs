---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc16d20384cd9db2d3b36da07ab58821bcffb0d55d030198b2ec12bdbda8df77
title: Manage Loyalty Program Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/manage_loyalty_program_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.manage_loyalty_program_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cf98f9b8e2736eec94925402472ae7af7d8e9e4fc5c386f8de393db2b5fcb4b
description: You can manage and view the program details of members, the tier that members belong to, the program currencies that members hold, member transactions, and benefits.
products:
  - Loyalty Management
release: "264"
---
# Manage Loyalty Program Members

You can manage and view the program details of members, the tier that members belong to, the program currencies that members hold, member transactions, and benefits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

You can also perform manual actions such as adjust points or change a tier for individual members or a group of members. For example, if you want to award more bonus points to all members enrolled on a specific date, select the members from the member list view, and adjust the points in bulk. You can perform bulk actions for up to 200 members.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note If you create a currency after currencies have already been assigned to members, you must manually create the associated Loyalty Member Currency records.

- **[Adjust Points](https://help.salesforce.com/s/articleView?id=xcloud.adjust_points.htm&release=264.0.0&type=5)**  
    Use Adjust Points to manually adjust member’s credited or debited points. The adjustments happen in real time.
- **[Change a Member Tier](https://help.salesforce.com/s/articleView?id=xcloud.change_a_member_tier.htm&release=264.0.0&type=5)**  
    You can change a member’s tier manually from the loyalty program member list view or record page. These changes happen in real-time mode.
- **[Issue Vouchers to Members](https://help.salesforce.com/s/articleView?id=xcloud.issue_member_voucher.htm&release=264.0.0&type=5)**  
    You can issue a voucher for a member from the Loyalty Program Member Record page.
- **[View Member Benefits](https://help.salesforce.com/s/articleView?id=xcloud.view_member_benefits.htm&release=264.0.0&type=5)**  
    You can view member benefit details, the status of benefits, and the records created or updated by Benefit Actions.
- **[Merge and Unmerge Memberships](https://help.salesforce.com/s/articleView?id=xcloud.merge_membership.htm&release=264.0.0&type=5)**  
    You can merge the memberships of two active loyalty program memberships. For example, you can merge duplicate memberships that are created by mistake or two or more memberships of an existing member. If two memberships are merged by mistake or if a member wants to separate their merged memberships, you can unmerge the memberships.
- **[View Promotions Categorized by Member’s Eligibility](https://help.salesforce.com/s/articleView?id=xcloud.member_promotion_eligibility.htm&release=264.0.0&type=5)**  
    Loyalty program managers and customer service reps can use the Promotion Eligibility component on Loyalty Program Member records to view members’ eligibility for promotions. The component categorizes promotions that members are enrolled in, are eligible for but not enrolled in, and are ineligible for. The component also provides users access to list views that users can use to enroll members in eligible promotions.
- **[Membership Change Tracking](https://help.salesforce.com/s/articleView?id=xcloud.member_status_change.htm&release=264.0.0&type=5)**  
    Create Loyalty Membership Lifecycle records to track membership change events. For example, you can track the duration and the validity of subscriptions or tiers that members have purchased.
- **[View Member Information from Any Salesforce Application](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_member_profile_cards.htm&release=264.0.0&type=5)**  
    Use Loyalty Member Profile component to display loyalty member information on the Contact or Account records. Or use them on any other records that have a lookup relationship with the Contact or the Account object, for example, Case records.
- **[Record Alerts in Loyalty Management](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_record_alerts.htm&release=264.0.0&type=5)**  
    Notify your customer service reps whenever you want the reps to act on a change in a member’s profile or on a new transaction journal. For example, you can alert a rep to issue a voucher on a member’s birthday or to validate a transaction that’s above the average transaction value for a member.