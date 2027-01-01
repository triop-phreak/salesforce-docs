---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d225ccf9bc5a3c82669706c893ede87e3db5e9959a000ff35af536572f86f839
title: Create a Loyalty Program Member
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/create_a_loyalty_program_member.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.create_a_loyalty_program_member.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15c100c7511e123bf59dbdb6642cd9e85de5891b57e14281193f52dc758b29da
description: You can create members who are enrolled in a loyalty program.
products:
  - Loyalty Management
release: "264"
---
# Create a Loyalty Program Member

You can create members who are enrolled in a loyalty program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

1. In the Loyalty Programs tab, select your loyalty program.
2. On the Setup, select Loyalty Program Members, and click **New**.
3. Select a type for the member.
    - If your member belongs to a business, select **Corporate**.
    - If your member doesn’t belong to a business, select **Individual**.
4. Select a Contact record or an Account record.
    - For an Individual type member, select a contact or a person account in the Contact field.
    - For a Corporate member, select a business acount in the Account field.
5. If your member is corporate and associated with an account, select **Account**.
6. Enter the membership number.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_tip.png)
    
    Tip To automatically generate membership numbers based on the format that your company uses, configure a custom logic.
7. Select a loyalty program member who referred the member to the program.
8. Select a date for enrollment.
9. Select the enrollment channel.
10. Select the loyalty program member associated with the corporate.
11. Select the member status.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)
    
    Note The member status has two values: active and inactive. The default member status is active. The active and inactive values can’t be edited or deleted. However, you can add new values to the member status field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)
    
    Note Last Activity Date and Statement Last Generated Date can be updated in the Edit mode. The dates are updated based on the member transactions.
12. Save your changes.

After a Loyalty Program Member record is created, a set of related records are automatically created for the member. A Loyalty Member Currency record is created for each active loyalty program currency. The Loyalty Member Currency records enable the loyalty program to track and manage the member's points balance. A Loyalty Member Tier record is created for each active tier group in the loyalty program. The Loyalty Member Tier records assign the member to the lowest tiers of the active tier groups.

To add a member to a group, go to the member's Loyalty Member record and then click **Add Member** on the Associated Groups related list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note Group Members is another related list that's added to the member's Loyalty Member record by default. This related list is for Group type Loyalty Program Member records. To remove the Group Members related list for Individual or Corporate type members, see [Update the Layout of Loyalty Program Member Record Page](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_group_record_layout.htm&type=5&language=en_US).