---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c2a6638b7f481b2548362562a652b7cbe915a2d2b107fe1ecc32bb0ee281c26
title: Merge and Split Groups or Households in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_households_merge.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_households_merge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d0b9088cd58c837f30ad5ea17316aa27f1fb1561486c88f1254f8f0bc975a9f
description: Merge two party relationship groups so that members, related contacts, groups, and businesses from a secondary group are added to the primary group. For example, merge two dealer groups after an acquisition. Use the Split guided workflow to move members, related contacts, groups, and business accounts from a party relationship group to a new or an existing party relationship group. For example, split two households after a divorce ora separation.
products:
  - Automotive
release: "264"
---
# Merge and Split Groups or Households in Automotive Cloud

Merge two party relationship groups so that members, related contacts, groups, and businesses from a secondary group are added to the primary group. For example, merge two dealer groups after an acquisition. Use the Split guided workflow to move members, related contacts, groups, and business accounts from a party relationship group to a new or an existing party relationship group. For example, split two households after a divorce ora separation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d146057e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146057e63 ">To merge and split party relationship groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146057e63 ">Group Membership AND Merge and Split Groups system permissions</td>

          </tr>
        </tbody>
      </table>

Before you merge party relationship groups, ensure that the number of members, related contacts, related groups, and related business accounts associated with the merged group comply with the limits for the guided flow.

Before you split party relationship groups, create the party role relationships required for the contact-contact relationship and account-account relationship records.

1. To merge party relationship groups:
    1. From the App Launcher, find and select **Party Relationship Groups**.
    2. Click **Merge**.
    3. Under Primary Group, for Group Name, search for and select the first party relationship group that you want to merge.
    4. Select the group that you want to keep.
        
        The primary group becomes the merged group.
    5. Under Secondary Group, for Group Name, search for and select the group that you want to merge into the Primary Group.
        
        The secondary group is deleted when the groups are merged.
    6. Click **Next**.
    7. For the merged group, select the details of the primary or the secondary group, or enter custom values.
    8. Click **Next**.
    9. Specify each member’s role in the group and how the member is related to others in the group.
    10. Designate a member as the primary member of the group.
    11. Specify each related contact’s role in the group and how the contact is related to others in the group.
    12. Specify how each related party relationship group and this group are related to each other.
    13. Specify how each related business account and this group are related to each other.
    14. Review merged records.
        
        To review some of the merged records later, select these records to create tasks that remind you review the records.
    15. Save your work.
2. To split party relationship groups:
    
    1. From the App Launcher, find and select **Party Relationship Groups**.
    2. From the list view, select the party relationship group that you want to split.
    3. On the party relationship group record page, from the actions menu, select **Split**.
        
        Under Current Group, the Split Group page shows the members, related contacts, related groups, related business accounts, and primary member of the group you’ve selected to split.
    4. Under Split Group:
    
    - To create a group, select **New Group**, and then enter a group name.
    - To use an existing group, select **Existing Group**, and then search for and select a party relationship group with at least one member.
    
    The workflow shows the members, related contacts, groups, and business accounts, and primary member of the group you select.
    
    1. Move members, related contacts, groups, and business accounts between the groups, and then click **Next**.
        
        You must move at least one member, related contact, related group, or related business account to the split group.
    2. Edit the details such as name, type, size, and income to reflect the changes to the current and split groups, and then click **Next**.
    3. Specify each member’s role in the group and how they’re related to others in the group.
    4. Designate one member as the primary member of the group.
    5. Specify each related contact’s role and how they’re related to others in the group.
    6. Specify how each related party relationship group is related to the split group.
    7. Specify how each related business account is related to the split group.
    8. Click **Next**.
    9. Click **Next**.
        
        If desired, select records that want to review later. The flow creates review tasks for the records you select.
    10. Save your work.

After you merge and split party relationship groups, make sure you review all related records and processes which are affected.