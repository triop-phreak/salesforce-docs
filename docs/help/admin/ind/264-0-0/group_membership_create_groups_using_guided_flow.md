---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0f46fb0a2abfe173bea46537828f15fb9f5e8b45c930e0a2308c59c97a85336
title: Create Groups by Using a Guided Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/group_membership_create_groups_using_guided_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.group_membership_create_groups_using_guided_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85f6e6bc5e9ec1c66ec14f65492095eea9f305254c1e9d4b057dba2a7feb1cec
description: Create party relationship groups by using a guided flow. Add members, related contacts, business accounts, and other groups. Specify roles and relationships for all members and entities.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Groups by Using a Guided Flow

Create party relationship groups by using a guided flow. Add members, related contacts, business accounts, and other groups. Specify roles and relationships for all members and entities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.group_membership_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Group Membership. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d672e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d672e64 ">To create a party relationship group by using the guided workflow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d672e64 "><a href="https://help.salesforce.com/s/articleView?id=ind.group_membership_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Group Membership. Then learn about how your product handles permissions and how to assign them.">View
                permissions information</a>.</td>

          </tr>
        </tbody>
      </table>

Before you create a party relationship group with the guided flow, create the necessary party role relationships. See [Define Groups and Relationships Between Individuals and Groups](https://help.salesforce.com/s/articleView?id=ind.group_membership_define_groups_relationships_between_individuals_groups.htm&release=264.0.0&type=5 "Set up details about the types of groups and relationships common to your organization. To describe groups with greater nuance, use categories and subtypes. Create common role and relationship definitions for contacts and accounts.").

The fields in the New Group guided flow, and the order in which they appear, are based on the party relationship group page layout. If you’d like different fields to be available, ask your Salesforce admin for help.

1. On a Party Relationship Groups list view page, click **New Group**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-group_membership_household-264-0-0-production-enus/23c6b60b-958b-40eb-9a37-c8bb37514d17/images/icon_note.png)
    
    Note Depending on your cloud, you can start the guided flow also by clicking **New Group** on an account list view page, on a case, or on a public complaint record page.
2. Specify these details.
    1. Enter a name.
    2. For Type, select **Group** or **Household**.
3. Search for and select members, related contacts, related business accounts, and related groups to add to the group.
    
    At least one individual member is required. When you start the flow from a case or from a public complaint record, the case or complaint participants are automatically selected as members. If needed, change them to related contacts.
    
    A related contact is someone connected to the group but not a member, such as a family physician. Differentiate between a related contact and a member of the group with the Included in Group field on the account-contact relationship.
    
    A related group represents a linked group, such as a neighboring household.
    
    A related business account represents a business that the group owns or interacts with.
4. Click **Next**.
5. Specify the roles and relationships for the members, related contacts, related groups, and related business accounts in the group.
    1. Specify each member’s role in the group and how they relate to others in the group. Designate one individual as the primary member of the group (for example, the head of the household).
    2. Specify each related contact’s role and how they relate to others in the group.
    3. Specify how each related party relationship group relates to this group.
    4. Specify how each related business account relates to this group.
6. Save your work.

#### See Also

- [Limits for Group Membership Guided Flows](https://help.salesforce.com/s/articleView?id=ind.group_membership_limits_for_guided_flows.htm&release=264.0.0&type=5 "Understand the limits that govern the group merge and split guided flows. To increase the limits, contact your Salesforce representative.")