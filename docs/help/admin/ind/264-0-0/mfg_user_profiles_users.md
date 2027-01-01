---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bc8f1f18f3dd85723a432973557f58d461b542aed699cd85e33e24eb5305488
title: Create User Profiles for Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_user_profiles_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_user_profiles_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1aa443ff7263be3ea9180b1b670ccccee2f6dbe956a78723038d8a491e2d9f8
description: Manage data access for users with profiles. Profiles define access to objects, fields, apps, tabs, and page layouts. Profiles are defined by the users’ job functions. You can assign only one profile to each user. Manufacturing Cloud doesn't come with default profiles, so you must clone any standard profile and customize it.
products:
  - Manufacturing
release: "264"
---
# Create User Profiles for Manufacturing Cloud

Manage data access for users with profiles. Profiles define access to objects, fields, apps, tabs, and page layouts. Profiles are defined by the users’ job functions. You can assign only one profile to each user. Manufacturing Cloud doesn't come with default profiles, so you must clone any standard profile and customize it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121031e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121031e66 ">To create user profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121031e66 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note Ensure you go through the resources on Profiles before you create and assign profiles to Manufacturing Cloud users. See [Profiles](https://help.salesforce.com/s/articleView?id=platform.admin_userprofiles.htm&type=5&language=en_US).

1. Create or clone a profile.
    
    We recommend you clone the Standard User profile and customize the permissions.
2. Click **Edit** on the profile you want to configure.
3. In the Page Layouts section, review the page layouts assignments for objects for that profile.
    
    You can navigate to the page layout assignments for an object and edit the assignments as needed.
4. In the Field-Level Security section, view and edit the field-level security access for objects for that profile.
    
    You can set fields to be visible, editable, or read only. See [Field-Level Security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US).
5. In the Custom App Settings section, select **Visible** for at least these apps.
    - Manufacturing
    - Service Console for Manufacturing
    - Partner Visits
    - Warranty Lifecycle Management
    - Product Catalog Management
6. In the Tab Settings section, view and edit the tab settings for objects for that profile.
    
    You can set a tab for an object to be Default Off, Default On, or Hidden. See [Tab Settings](https://help.salesforce.com/s/articleView?id=platform.permissions_tab_settings_ref.htm&type=5&language=en_US).
7. In the Standard Object Permissions and the Custom Object Permission sections, view and edit the type of access that users have to objects.
    
    We recommend you provide your users at least Read access on all Manufacturing Cloud objects. See [Edit Object Permissions in Profiles](https://help.salesforce.com/s/articleView?id=platform.perm_sets_object_perms_edit.htm&type=5&language=en_US).
8. Specify other details as required.
9. Save your changes.

Create users and assign them profiles to specify their minimum permissions and access settings.

To extend users’ their functional access without changing their profiles, create permission sets and assign them to users.