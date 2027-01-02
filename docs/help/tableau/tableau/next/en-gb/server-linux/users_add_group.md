---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e69b53c5624435b90e150abae71434085b737f63f83327cc25e67c227f98c2f7
title: Add Users to a Group
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/users_add_group.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/users_add_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4de6854b47735b05e283b52730dc7d919be6223d8245cdf3f928294117e1b77e
description: Add users to a group on Tableau Server.
---
[Skip to main content](#main-content)

# Add Users to a Group

You can organise Tableau Server users into groups to make it easier to manage multiple users. You can create groups on the server or import groups from Active Directory.

If you're managing users with an [External identity store](https://help.tableau.com/v0.0/server-linux/en-gb/plan_identity_store.htm#external), such as Active Directory, add users to a group through the external identity store itself. Once users are added to a group in the external identity store, Tableau Server is able to update those users by synchronising the group of users in the external identity store with the group of users on Tableau Server.

For example, to keep Active Directory group membership up to date, we recommend you review the following:

- Site administrators can synchronise selected groups on demand in a site. For more information, see [Synchronise Active Directory Groups on a Site](https://help.tableau.com/v0.0/server-linux/en-gb/groups_create_adsync.htm).
- Server administrators can synchronise all Active Directory groups on the server based on a schedule or on-demand. For more information, see [Synchronise All Active Directory Groups on the Server](https://help.tableau.com/v0.0/server-linux/en-gb/groups_globalsync.htm).

**Notes:**

- In the context of user and group synchronisation, Tableau Server configured with LDAP identity store is equivalent to Active Directory. Active Directory synchronisation features in Tableau Server function seamlessly with properly configured LDAP directory solutions. When identity pools are configured, you cannot add groups to an identity pool.
- Adding groups to an [identity pool](https://help.tableau.com/v0.0/server-linux/en-gb/identity_pools.htm) is not supported. Only individual users can be added to an identity pool.

If you're managing users with an [Local identity store](https://help.tableau.com/v0.0/server-linux/en-gb/plan_identity_store.htm#local), use the procedures described below to add users to a group.

To add a user to a group, the group must already exist.

## Add users to a group (Users page)

1. In a site, click **Users**.
2. Select the users you want to add to a group, and then click **Actions** > Group Membership.
    
    ![A user list with display names, two of which are selected to be part of a group action.](/tableau/next/en-gb/server-linux/en-gb/Img/users7.png)
3. In the Group Membership dialog box, select the groups and then click **Save**.

## Add users to a group (Groups page)

1. In a site, click **Groups**, and then click the name of the group.
    
    ![A list of groups with tick boxes for selection.](/tableau/next/en-gb/server-linux/en-gb/Img/groups_addusers_group.png)
2. In the group's page, click **Add Users**.
    
    ![Group page showing the Add Users button.](/tableau/next/en-gb/server-linux/en-gb/Img/groups_addusers.png)
3. In the Add Users dialog box, select the users to be added, and then click **Add Users**.