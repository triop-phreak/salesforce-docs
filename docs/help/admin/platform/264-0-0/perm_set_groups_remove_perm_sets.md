---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8760d220c92145f9f3f759ad02a7567f6db8d790f77353bcf76f71ab803fd21f
title: Remove Permission Sets from Permission Set Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_set_groups_remove_perm_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_remove_perm_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ff2081f97014f0a13b92e9c4234bed380b4fec9cb9819b3c5d6d4b3f3952767
description: If you no longer need a permission set in a permission set group, you can remove the permission set from the group.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Remove Permission Sets from Permission Set Groups

If you no longer need a permission set in a permission set group, you can remove the permission set from the group.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/articleView?id=overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37845e92">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37845e92 ">To create a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37845e92 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37845e92 ">To assign a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37845e92 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37845e92 ">To create a permission set group:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37845e92 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

There are several ways to remove permission sets from permission set groups. The most efficient method depends on how many updates you’re making.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_tip.png)

Tip Instead of completing this task manually, get help from Setup with Agentforce. For example, tell the Setup agent, “Remove the Case Management permission set from the Service\_Rep permission set group.” For more information, see [User Access Management in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_user_access.htm&language=en_US).

#### See Also

- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&release=264.0.0&type=5 "A permission set is a collection of settings and permissions that give users access to various tools and functions. Permission sets extend users’ functional access without changing their profiles and are the recommended way to manage your users’ permissions.")

## Remove a Single Permission Set from Multiple Permission Set Groups

If you’re removing a permission set from several permission set groups, it’s most efficient to make these updates from the permission set’s summary page.

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Select a permission set.
3. Click **View Summary**.
4. In the Related Permission Set Groups tab, select the permission set groups, and then click **Remove**.

## Remove Multiple Permission Sets from a Permission Set Group on the Summary Page

If you’re removing multiple permission sets from the same permission set group, you can make this update from the permission set group’s summary page.

1. From Setup, in the Quick Find box, enter Permission Set Groups, and then select **Permission Set Groups**.
2. Select a permission set group.
3. Click **View Summary**.
4. In the Included Permission Sets tab, select permission sets, and then click **Remove**. After the update is complete, the permission set group status changes to Updated.

## Remove Multiple Permission Sets from a Permission Set Group on the Detail Page

If you’re removing multiple permission sets from the same permission set group, you can also make this update from the permission set group’s detail page.

1. From Setup, in the Quick Find box, enter Permission Set Groups, and then select **Permission Set Groups**.
2. Select a permission set group.
3. Click **Permission Sets in Group**.
4. Select the permission sets that you want to remove from the group.
5. Click **Remove Permission Sets**.
6. To confirm the change, click **OK**, and then click **Done**. After the update is complete, the permission set group status changes to Updated.