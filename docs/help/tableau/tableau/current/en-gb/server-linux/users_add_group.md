---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c47810b609e0f3d399c2c64fff903dd1ba6728dad5863672694766292983cea8
title: Add Users to a Group
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/users_add_group.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/users_add_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ac980274ac05c6a698bc3e9fc6b4b09f0ffa26e4639e1a2134c46fbdab98e4b
description: Add users to a group on Tableau Server.
---
[Skip to main content](#main-content)

# Add Users to a Group

You can organise Tableau Server users into groups to make it easier to manage multiple users. You can create groups on the server or import groups from Active Directory.

If you're managing users with an [External identity store](https://help.tableau.com/current/server-linux/en-gb/plan_identity_store.htm#external), such as Active Directory, add users to a group through the external identity store itself. Once users are added to a group in the external identity store, Tableau Server is able to update those users by synchronising the group of users in the external identity store with the group of users on Tableau Server.

For example, to keep Active Directory group membership up to date, we recommend you review the following:

- Site administrators can synchronise selected groups on demand in a site. For more information, see [Synchronise Active Directory Groups on a Site](https://help.tableau.com/current/server-linux/en-gb/groups_create_adsync.htm).
- Server administrators can synchronise all Active Directory groups on the server based on a schedule or on-demand. For more information, see [Synchronise All Active Directory Groups on the Server](https://help.tableau.com/current/server-linux/en-gb/groups_globalsync.htm).

**Notes:**

- In the context of user and group synchronisation, Tableau Server configured with LDAP identity store is equivalent to Active Directory. Active Directory synchronisation features in Tableau Server function seamlessly with properly configured LDAP directory solutions. When identity pools are configured, you cannot add groups to an identity pool.
- Adding groups to an [identity pool](https://help.tableau.com/current/server-linux/en-gb/identity_pools.htm) is not supported. Only individual users can be added to an identity pool.

If you're managing users with an [Local identity store](https://help.tableau.com/current/server-linux/en-gb/plan_identity_store.htm#local), use the procedures described below to add users to a group.

To add a user to a group, the group must already exist.

## Add users to a group (Users page)

1. In a site, click **Users**.
2. Select the users you want to add to a group, and then click **Actions** > Group Membership.
    
    ![A user list with display names, two of which are selected to be part of a group action.](/tableau/current/en-gb/server-linux/en-gb/Img/users7.png)
3. In the Group Membership dialog box, select the groups and then click **Save**.

## Add users to a group (Groups page)

1. In a site, click **Groups**, and then click the name of the group.
    
    ![A list of groups with tick boxes for selection.](/tableau/current/en-gb/server-linux/en-gb/Img/groups_addusers_group.png)
2. In the group's page, click **Add Users**.
    
    ![Group page showing the Add Users button.](/tableau/current/en-gb/server-linux/en-gb/Img/groups_addusers.png)
3. In the Add Users dialog box, select the users to be added, and then click **Add Users**.