---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b16d2b9c29932ddcd74910a942b051a092d668f30939b40c26e3ebbe0564c614
title: Create a User Group for Round-Robin Assignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_users_create_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_users_create_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c647a9016bc1e931dfe4fd06186cf0e3f8a67a3ee1058323d0a77e5e0f59aa58
description: Use groups for round-robin lead assignment. When you assign a prospect to a group, the prospect is assigned to a group member, equally distributing leads.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create a User Group for Round-Robin Assignments

Use groups for round-robin lead assignment. When you assign a prospect to a group, the prospect is assigned to a group member, equally distributing leads.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88293e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88293e56 ">To create a user group:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88293e56 ">
              <span>Account Engagement Administrator,
                Marketing, or Sales Manager role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Select **Admin** (**Account Engagement Settings** in the Lightning app), and then **User Management** | **Groups**.
2. Click **\+ Add User Group**.
3. Name the group.
4. Click **Create Group**.

Add a user to the group from the user’s record, or add users in bulk from the user table at **Admin** | **Users**.

The order in which prospects are assigned to users depends on a few factors.

- If users have assigned prospects, a new assignment is given to the user with the least recent lead assignment.
- If users have no assigned prospects, a new assignment is given to the user whose account was created first.