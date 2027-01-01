---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2fe6c61e58937422e3b191e62ef95a0909f927f919a357f03f9a4d4eb7f4127
title: View and Edit Tab Settings in Permission Sets or Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_tab_visibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_tab_visibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9b8999cd2185d6fa1d22cc887798e5432b48357a06ae5e34e3b27a33008e456
description: Tab settings specify a tab’s availability in App Launcher or the All Tabs page and its default visibility in apps.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# View and Edit Tab Settings in Permission Sets or Profiles

Tab settings specify a tab’s availability in App Launcher or the All Tabs page and its default visibility in apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Tab settings available in: <strong>All</strong> Editions except <strong>Database.com</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Permission sets available in: <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Profiles available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23177e121">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23177e121 ">To view tab settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23177e121 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23177e121 ">To edit tab settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23177e121 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note You can view and edit tab settings in permission sets only if the permission set has a license type specified.

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**. Or, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Select a permission set or profile.
3. Go to tab settings for an object.
    - Permission sets or enhanced profile user interface—In the Find Settings box, enter the name of the object you want and select it from the list, and then click **Edit**.
    - Original profile user interface—Click **Edit**, and then scroll to the Tab Settings section.
4. [Specify the tab settings.](https://help.salesforce.com/s/articleView?id=platform.permissions_tab_settings_ref.htm&release=264.0.0&type=5 "Tab settings specify whether a tab is visible in its associated app. They also determine whether a tab appears in the All Tabs page in Salesforce Classic and whether objects appear in the Lightning Experience App Launcher and navigation menus. Tab settings labels in permission sets differ from the labels in profiles.")
5. Click **Save**.

You can also see all tabs that a user can access or the tabs included in a permission set or permission set group from their related access summaries.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note If Salesforce CRM Content is enabled for your organization but the **Salesforce CRM Content User** checkbox isn't enabled on the user detail page, the Salesforce CRM Content app has no tabs.

- **[Tab Settings](https://help.salesforce.com/s/articleView?id=platform.permissions_tab_settings_ref.htm&release=264.0.0&type=5)**  
    Tab settings specify whether a tab is visible in its associated app. They also determine whether a tab appears in the All Tabs page in Salesforce Classic and whether objects appear in the Lightning Experience App Launcher and navigation menus. Tab settings labels in permission sets differ from the labels in profiles.

#### See Also

- [Configure Permissions and Access in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_permissions_access.htm&release=264.0.0&type=5 "Configure object, field, and user permissions as well as other access and feature settings in permission sets.")
- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&release=264.0.0&type=5 "A permission set is a collection of settings and permissions that give users access to various tools and functions. Permission sets extend users’ functional access without changing their profiles and are the recommended way to manage your users’ permissions.")