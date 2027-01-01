---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 242f5ec470001d078e63117bad19c1214df015b9ee1d23b03d71e2c4186fe783
title: Add Permission Sets to Permission Set Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_set_groups_create_with_perm_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_create_with_perm_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b38473c1030284cbc6c6c86646e8bd8907b71fc94a98df078bf1b272b9878562
description: After you’ve created a permission set group, you can add permission sets to the group based on the needs of a particular user job role or persona.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Add Permission Sets to Permission Set Groups

After you’ve created a permission set group, you can add permission sets to the group based on the needs of a particular user job role or persona.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/articleView?id=overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71390e92">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71390e92 ">To create a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71390e92 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71390e92 ">To assign a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71390e92 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71390e92 ">To create a permission set group:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71390e92 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

There are several ways to add permission sets to permission set groups. The most efficient method depends on how many updates you're making. You can add up to 100 permission sets to a permission set group.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_tip.png)

Tip Instead of completing this task manually, get help from Setup with Agentforce. For example, ask the Setup agent, “Can you add the Full Account Access permission set to the Sales Manager permission set group?” For more information, see [User Access Management in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_user_access.htm&language=en_US).

#### See Also

- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&release=264.0.0&type=5 "A permission set is a collection of settings and permissions that give users access to various tools and functions. Permission sets extend users’ functional access without changing their profiles and are the recommended way to manage your users’ permissions.")

## Add a Single Permission Set to Multiple Permission Set Groups

If you're adding a permission set to several permission set groups, it's most efficient to make these updates from the permission set's summary page.

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Select a permission set.
3. Click **View Summary**.
4. In the Related Permission Set Groups tab, click **Add**. Select permission set groups, and then click **Add**.

## Add Multiple Permission Sets to a Permission Set Group from the Summary Page

If you're adding multiple permission sets to the same permission set group, you can make this update from the permission set group's summary page.

1. From Setup, in the Quick Find box, enter Permission Set Groups, and then select **Permission Set Groups**.
2. Select a permission set group.
3. Click **View Summary**.
4. In the Included Permission Sets tab, click **Add**.
5. Select permission sets, then click **Add**. After the update is complete, the permission set group status changes to Updated.

## Add Multiple Permission Sets to a Permission Set Group from the Detail Page

If you're adding multiple permission sets to the same permission set group, you can also make this update from the permission set group's detail page.

1. From Setup, in the Quick Find box, enter Permission Set Groups, and then select **Permission Set Groups**.
2. Select a permission set group.
3. Click **Permission Sets in Group**.
4. On the Add Permission Sets detail page, select the permission sets that you want to add to the group, and click **Add**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_tip.png)
    
    Tip For easier management, you can first create a list view to filter permission sets. Then select this list view when you add permission sets to the permission set group.
5. Click **Done**. After the update is complete, the permission set group status changes to Updated.