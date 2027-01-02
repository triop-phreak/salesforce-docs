---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06663714af58201d6e823f18e7a5e9fdfe158cdd1ffb00cb7cbd29aae78e8f95
title: Admin Profiles
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/admin_profiles.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/admin_profiles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30e9dff1979da6467c95039fba07ddd2403edebcc0a323c220e611920bc7b5b3
description: Create admin profiles to grant users specific administrative capabilities without full content access.
products:
  - Tableau Server
---
[Skip to main content](#main-content)

# Admin Profiles

The Server Administrator and Site Administrator site roles grant users automatic permissions to various administrative settings but also all content. This means that if a user is made an admin so they can add users to the site or manage groups, they can also access all content on the site. In many settings, this type of access isn't ideal.

Admin Profiles are a way to give a user a specific set of administrative capabilities without giving them universal content access. Each admin profile defines a specific set of capabilities. Users are then assigned to a profile and gain the ability to perform those tasks.

- Admin profile capabilities include user management and group management. They don't include the ability to modify site settings.
- Admin profiles are created and managed by a Tableau Server Admin. Site admins can be authorized to assign users to profiles, but site admins can't edit or create admin profiles.
- Admin profiles don't grant access to content.

## Create an admin profile

Creating an admin profile consists of setting up the profile capabilities and adding it to sites. Only a Tableau Server Administrator can create an admin profile.

### Open the Admin Profiles page

1. As a Tableau Server Administrator, go to All Sites to access server-level settings.
    
    1. Open the dropdown for the site selector and choose Manage all sites.
2. In the left pane, select Admin Profiles.

Any existing profiles appear in the Admin profiles list. A pane to the right shows details for the selected profile. A selected profile has three tabs: Capabilities, Sites, and Users.

- The **Capabilities** tab shows all the capabilities at a glance.
- The **Sites** tab shows which sites the admin profile is present on, and how many users per site have the profile. Add the profile to existing sites from this tab.
- The **Users** tab shows which users have the profile. This tab is useful for auditing but users can't be assigned a profile from this tab. Profile assignment happens from the Users page.

![the Admin Profiles screen, with a list of four admin profiles and one selected to show its details](/tableau/current/en-us/server-linux/en-us/Img/admin_profiles.png)

### Make a new admin profile

1. Click the New Admin Profile button.
2. Name the profile.
    
    1. This name appears in a dropdown when assigning the profile to users, so make it descriptive but short.
    2. Avoid potentially conflicting names, such as site roles like "Site Admin Creator.")
3. Select which [Admin profile capabilities](#capabilities) the profile should grant.
    
    1. Some capabilities depend on other capabilities. For example, "See users" is required for the capability "Add new users." The help text for each capability describes any dependencies it has.
    2. Users can have at most one profile per site.
4. (Optional) Add a description that describes the admin profile's purpose.
5. Click the Create Admin Profile button.

![the Create Admin Profiles dialog, showing the capabilities for user and group management](/tableau/current/en-us/server-linux/en-us/Img/admin_profiles_capabilities.png)

The profile now exists on the server, but it's not yet available on any sites. The next step is to add the profile to a site and add users.

### Add the profile to a site

1. Select the profile from the list of admin profiles.
2. Go to the Sites tab.
3. Click the Assign Admin Profile to Site button.
4. Select the sites that the profile should be available on.

The final step is to assign the profile to users. Because only server admins can access the Admin Profiles page, this step isn't done on the Admin Profiles page. Instead, users are assigned an admin profile from the Users page.

## Assign an admin profile to users

To be given an admin profile, a user must have an Explorer or Creator site role. Users can be assigned only one admin profile per site.

_Site or Server administrator_. Users can be assigned admin profiles at the site level:

1. Go to the Site Users page.
2. Open the action menu (...) for the user.
3. Select Site role…
4. Use the Admin profile dropdown to assign them a profile.
    
    1. To assign a profile that doesn't appear in the dropdown, ask a server admin to make sure the profile has been added to the site.

![The site role dialog showing dropdowns for site role and admin profile](/tableau/current/en-us/server-linux/en-us/Img/admin_profiles_siteroles.png)

_Server administrators only_. Users can be assigned admin profiles at the server level:

1. Go to the Server Users page.
2. Open the action menu (...) for the user.
3. Select Site membership…
4. For each site the user belongs to, use the Admin profile dropdown to assign them a profile.
    
    1. Each site's dropdown shows profiles that have been added to that site. To assign a profile that doesn't appear in the dropdown for that site, go back to the section [Add the profile to a site](#addtosite) and make sure the profile has been added to that site.

## Manage admin profiles

To manage an admin profile, go to the Admin Profiles page. (All sites > Admin Profiles in the left pane). From there:

- Edit an admin profile by opening the action menu (...) for the profile and selecting Edit Profile.
- Delete an admin profile by opening the action menu (...) for the profile and selecting Delete Profile.
- Remove a profile from a site by selecting the profile and going to its Sites tab. Open the action menu (...) for a site and choose Remove from site.
    
    - If there are any users assigned to that profile on that site, they lose their admin capabilities.

## Admin profile capabilities

Unlike groups, which are evaluated in combination to determine [effective permissions](https://www.google.com/url?q=https://help.tableau.com/current/server/en-us/permission_effective.htm%23evaluate-permission-rules&sa=D&source=docs&ust=1779301708030028&usg=AOvVaw25MOy5kCxsHS0XglS-Kwqg), a single admin profile defines what a user with that profile can and can't do. Set up each admin profile to exactly describe what capabilities a user with that profile has.

### User Management

<table class="table--plain" style="width: 100%;"><colgroup><col> <col> <col></colgroup><tbody><tr><td style="font-weight: bold;">Capability</td><td style="font-weight: bold;">Definition</td><td style="font-weight: bold;">Notes</td></tr><tr><td>Add new users</td><td>Create and add new users to the site</td><td>To be able to add users by importing a file upload, the admin profile must include Manage user settings in addition to Add new users.</td></tr><tr><td>Manage user settings</td><td>Assign site roles and manage user settings</td><td>User settings include locale, email address, force password update, and so on. May need to be granted on multiple sites.*</td></tr><tr><td>See users</td><td>See what users exist on the site</td><td>See users is required for all other user management capabilities in the UI.</td></tr><tr><td>Delete users</td><td>Permanently remove users</td><td>&nbsp;</td></tr></tbody></table>

\*When an end user has access to multiple sites, some of their user settings such as email address are shared across sites. For a user with an admin profile to manage these settings, they need to be granted the _Manage user settings_ capability on every site the end user is on.

For example, consider user Oscar who is a viewer on Site A and Site B. Uma is a user with an admin profile that includes _Manage user settings_ on Site A. Uma won't be able to manage Oscar's email address—even on Site A—unless Uma is given an admin profile on Site B that includes _Manage user settings_.

### Group Management

<table style="width: 100%;" class="table--plain"><colgroup><col> <col> <col></colgroup><tbody><tr><td style="font-weight: bold;">Capability</td><td style="font-weight: bold;">Definition</td><td style="font-weight: bold;">Notes</td></tr><tr><td>Create new groups</td><td>Create groups with and without grant role on sign-in</td><td>&nbsp;</td></tr><tr><td>See groups</td><td>See what groups exist on the site</td><td>See groups is required for all other group management capabilities in the UI.</td></tr><tr><td>Edit group details</td><td>Change group names and grant role on sign-in status.</td><td>&nbsp;</td></tr><tr><td>Add users to groups</td><td>Manage group membership</td><td>Only users with an admin site role can assign an admin site role to another user.</td></tr><tr><td>Delete groups</td><td>Permanently remove groups</td><td>&nbsp;</td></tr></tbody></table>