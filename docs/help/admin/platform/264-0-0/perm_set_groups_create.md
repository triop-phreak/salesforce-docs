---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3012d6b6668bab317a774c1528f6675d91cf67daf53aaf4b7e54d9c66827ab4d
title: Create a Permission Set Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_set_groups_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bc882da319f1f7adaf73345433d3629d998ca08cd8acb912f37530cab7653ad
description: Before you create a permission set group, assess your existing permission sets and users. Evaluate the types of job functions that your target group of users have, and group the permission sets based on their job functions.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Create a Permission Set Group

Before you create a permission set group, assess your existing permission sets and users. Evaluate the types of job functions that your target group of users have, and group the permission sets based on their job functions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/articleView?id=overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55641e92">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55641e92 ">To create a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55641e92 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55641e92 ">To assign a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55641e92 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55641e92 ">To create a permission set group:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55641e92 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_tip.png)

Tip Setup with Agentforce can help you work with permission set groups more efficiently. For more information, see [Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&language=en_US) and [User Access Management in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_user_access.htm&language=en_US).

1. From Setup, in the Quick Find box, enter Permission Set Groups, then select **Permission Set Groups**.
2. Click **New Permission Set Group**.
3. Enter a label and description for the permission set group, and save your work.
4. To see your new permission set group in a list view, from Setup, select **Permission Set Groups** again, then from the list view dropdown menu choose **All Permission Set Groups**.

To delete a permission set group, select the permission set group in the list view to open the Permission Set Group detail page, then click **Delete**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Before you delete a permission set group, keep these points in mind:

- You must remove all user assignments from the permission set group before you can delete it.
- You can’t delete Salesforce-provided standard permission set groups. You can only delete custom permission set groups.
- When you view permission set groups in a list view, **Delete** and other actions aren’t available in the list view dropdown menu.

For more information on deleting permission set groups, see [Permission Set Group Considerations](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_considerations.htm&release=264.0.0&type=5 "When working with permission set groups, keep these behaviors in mind.").

- **[Add Permission Sets to Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_create_with_perm_sets.htm&release=264.0.0&type=5)**  
    After you’ve created a permission set group, you can add permission sets to the group based on the needs of a particular user job role or persona.
- **[Remove Permission Sets from Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_remove_perm_sets.htm&release=264.0.0&type=5)**  
    If you no longer need a permission set in a permission set group, you can remove the permission set from the group.