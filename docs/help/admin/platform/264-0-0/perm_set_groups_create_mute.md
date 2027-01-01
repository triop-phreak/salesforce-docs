---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0a5ca2c0c556fe32f19429b14c0e9b76d04eb53ae1e67b25c06f00dc7c51144
title: Mute a Permission in a Permission Set Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_set_groups_create_mute.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_create_mute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12ffe673402ce8023913e02f495328cd234a407dd4b545d1e577ec5a569f73ca
description: You can mute one or more permissions in a permission set group. If you mute a permission in a permission set group, only the permission set group is affected. The permission sets themselves aren’t affected.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Mute a Permission in a Permission Set Group

You can mute one or more permissions in a permission set group. If you mute a permission in a permission set group, only the permission set group is affected. The permission sets themselves aren’t affected.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/articleView?id=overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35543e92">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35543e92 ">To mute a permission in a permission set group:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35543e92 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

Before muting permissions within a permission set group, review your business and user needs for the permission set group and understand how [permission dependencies](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_muting_dependencies.htm&release=264.0.0&type=5 "When you mute a permission in a permission set group, the muted permission impacts permissions that depend on it within the group. Understand how muting dependencies work and the effects of muting permissions on your users.") can affect access.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Muting only impacts permission set group users. Users outside of the group who are assigned directly to the permission sets remain unaffected.

1. From Setup, in the Quick Find box, enter Permission Set Groups, and then select **Permission Set Groups**.
2. Select the permission set group in which you want to mute permissions.
3. Click **Muting Permission Set in Group**, and then click **New**.
    
    Only one muting permission set is allowed per permission set group.
4. Give your muting permission set a label and API name and click **Save**.
5. Click the link for your new muting permission set.
6. In the Find Settings box, search for the name of the object or permission that you want to mute. Select it and click **Edit**.
    
    You can also navigate to permission or access settings pages from the muting permission set's detail page.
7. Select **Muted** for the permission or setting that you want to mute and click **Save**. If a confirmation message is displayed, review your changes and click **Save** or **Cancel**.
    
    ![Screen shot of Account object permissions with Delete and Modify All muted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/psg_mute_accounts.png)

#### See Also

- [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&release=264.0.0&type=5 "A permission set group streamlines permissions assignment and management. Use a permission set group to bundle permission sets together based on user job personas or roles. Permission set groups make managing access easier when you're maintaining multiple personas with overlapping permissions.")
- [Permission Set Group Muting Dependencies](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_muting_dependencies.htm&release=264.0.0&type=5 "When you mute a permission in a permission set group, the muted permission impacts permissions that depend on it within the group. Understand how muting dependencies work and the effects of muting permissions on your users.")