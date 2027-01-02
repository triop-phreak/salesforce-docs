---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 089ad4f076a73f98898ddc67c32ec40447650545c585076bc8c6deb8bd8d73b2
title: View, Manage, or Remove Users
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/users_view.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/users_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3738ab3d0220a358a2fb48f37a7c43d6354a20729d22545738e29c75165494e8
description: View, manage, or remove users on a Tableau Cloud site.
---
[Skip to main content](#main-content)

# View, Manage, or Remove Users

Server administrators can manage a site’s users such as adding and removing users, setting the groups they’re members of, setting their site roles, and so on. Server administrators can manage users on multiple sites at a time on the All Sites page.

> [!TIP]
> 
>  [Admin Profiles](https://help.tableau.com/current/server-linux/en-us/admin_profiles.htm) grant non-administrator users specific capabilities around user and group management without increasing their content access.

View and manage users on a site

Sign in to a site as an server administrator, or a user with an admin profile with sufficient capabilities, and then select Users. On this page you can do any of the following to manage users:

- Set group membership, set site role, or remove the user from the site. If you’ve configured the site for SAML single sign-on, you can set the selected users’ authentication type. If your server is configured for password policies and account access lockout, you can unlock access to a user's locked out account. If you server is configured for one or more [identity pools](https://help.tableau.com/current/server-linux/en-us/identity_pools.htm), you can add or remove users.
    
    ![The Site Users list with the actions menu.](/tableau/current/en-us/server-linux/en-us/Img/user_site_remove_server.png)
- Select a user's name to see details about them, such as content they own, views they subscribe to, and their account settings.
    
    The user Settings page is available when the following conditions are true:
    
    - The user is a member only of sites that the site administrator controls
    - Site administrators can manage users by default. Tableau Server administrators can change this access for site admins.
    
    ![The user profile with Actions highlighted.](/tableau/current/en-us/server-linux/en-us/Img/user_site_view_settings2.png)
    
    If the server is configured to use the internal user management system (Local Authentication), you can edit the **Display Name**, Email, and **Password** for users after they have been added. If you are making many changes, you may find it easier to import the changes from a CSV file. For details, see [Import Users](https://help.tableau.com/current/server-linux/en-us/users_import.htm) and [CSV Import File Guidelines](https://help.tableau.com/current/server-linux/en-us/csvguidelines.htm).

View and edit server users

Sign in to Tableau Server as a server administrator. On the site menu, select Manage All Sites, and then select Users.

Manage users’ site membership

By default, server and site administrators, or a user with an admin profile with sufficient capabilities, can manage users at the individual site level. Server administrators can also manage users and their site roles on multiple sites. You do this at the All Sites level (at the server level).

1. In the site menu, select **Manage All Sites**, and then select Users.
2. On the Server Users page, select the check boxes next to the users, and then select Actions > Site Membership.
3. Select one or more sites, and a site role for each site, and then click Save.

Search for users (or groups or sites)

To search for a specific user (or group or site), use the filter toggle in the upper right to display the search box and site role filter. Then use the search box or filters to find the users (or group or site) you want. The search operation checks the display name and user name attributes.

The search box supports the wildcard (\*) character. For example, searching for `John*` will return all names that start with _John_.

In addition:

- Starting in Tableau Server 2021.4.1, you can use the wildcard character (\*) with a special character to search for names that contain special characters. For example, `sync-*` or `*sync-*`.
- Starting in Tableau Server 2022.1.13, when you search for names with diacritics, names must be entered with exact diacritics return relevant results. For example, to search for _José_, enter `José`. Searching for `Jose` will not return results.
- Starting in Tableau Server 2022.3.5, you can use the wildcard character (\*) with AND or OR conditions when filtering user names. For example, searching for `*aw* AND John*` returns all users whose user names contain _aw_ and whose names start with _John_.
    - Note that the wildcard with AND or OR is only available when filtering user names, not display names.

![A search bar and dropdown menus for filtering by site role.](/tableau/current/en-us/server-linux/en-us/Img/user_view_search.png)

Remove users from a site

You can remove a user only if the user does not own any content (projects, workbooks, views, data sources, collections, or data alerts for example). If you attempt to remove a user who owns content, the user site role will be set to **Unlicensed**, but the user will not be removed.

If the default All Users group has enabled Grant site role on sign in, that user's content must be reassigned to another user or removed before they can be unlicensed or removed. For more information on Grant role on sign in, see [Removing users affected by Grant role on sign in](https://help.tableau.com/current/server-linux/en-us/grant_role.htm#remove). For more information on changing content ownership, see [Manage Content Ownership](https://help.tableau.com/current/server-linux/en-us/owner.htm)

**Note:** On Tableau Server, when an administrator removes a user from a site (and the user belongs only to that one site), the user is also deleted from the server.

1. Sign in to a site as an administrator, or a user with an admin profile with sufficient capabilities, and go to the Users page. Select one or more users to remove, and then select Actions > Remove from Site.
    
    ![The Site Users list with the actions menu.](/tableau/current/en-us/server-linux/en-us/Img/user_site_remove_server.png)
2. Click **Remove Users** button in the confirmation dialog.

Remove users from the server

You can remove a user only if the user does not own any content (projects, workbooks, views, or data sources). If you attempt to remove a user who owns content, the user site role will be set to Unlicensed, but the user will not removed.

If a user is a member of multiple sites, and they own content on any of those sites, they are removed from the sites on which they don’t own content. The user remains a member on sites where they own content, but demoted to the Unlicensed site role.

1. In the site menu, click Manage All Sites, and then click Users. In a single-site environment, click Users.
    
    Select one or more users to delete, and then click Actions > Delete.
    
    ![Form to delete users on Tableau Server.](/tableau/current/en-us/server-linux/en-us/Img/user_srvr_delete.png)
2. Click **Delete** in the confirmation dialog box.

Change passwords for users of a single site

To change the password for a user with membership to a single site, sign in to Tableau Server as a site administrator or a server administrator, or a user with an admin profile with sufficient capabilities.

1. Ensure that the correct site is selected in the menu.
2. Click Users.
3. Click the display name of a user.
4. Click Settings.
5. Click the Change Password link, edit the password, and then click Save Password.
    
    ![Click the Change Password link in the User Settings.](/tableau/current/en-us/server-linux/en-us/Img/users_change_password.png)

Change passwords for users of multiple sites

To change the password of a user with membership to multiple sites, sign in to Tableau Server as a server administrator.

1. In the site menu, click Manage All Sites.
2. Click Users.
3. Click the display name of a user.
4. Click the Change Password link, edit the password, and then click Save Password.
    
    ![A form to change your password.](/tableau/current/en-us/server-linux/en-us/Img/users_change_password2.png)