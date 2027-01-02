---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c266a4f0dc27a4763fed030c04c74d7ffa631b9c9d8a926a1570745cb745752e
title: Add Remaining Users to Tableau Cloud
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/guides/migration/cloud_migration_part6.md
canonical_url: https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part6.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4366746175620655c81a6fe878e04e18aaa358a67f3bf2fb7b7a0a2f8087be0
description: You are in the Tableau Cloud Manual Migration Guide
---
[Skip to main content](#main-content)

# Add Remaining Users to Tableau Cloud

You are in the [Tableau Cloud Manual Migration Guide.](https://help.tableau.com/current/guides/migration/en-gb/emg_intro.htm) This guide describes how to manually migrate Tableau Server deployments with fewer than 100 users to Tableau Cloud.

Now that you've migrated over all the content and set up your projects, groups and permissions, you can add the rest (or all) of your users.

This topic describes how to add users within a site. To add or remove users and modify their site roles across multiple sites, cloud administrators can use Tableau Cloud Manager. For more information, see [Manage Users With Tableau Cloud Manager](https://help.tableau.com/current/online/en-gb/cloud_manager_users.htm).

## Add users

As soon as you add users, they will be able to access content. Make sure to follow the procedures in [Configure Permission and Content Access for Migrated Users](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part5.htm) before adding users.

We also recommend learning about user site roles before migrating to Tableau Cloud. See [Set Users' Site Roles](https://help.tableau.com/current/online/en-gb/users_site_roles.htm).

You can add users manually as shown below. If you have a lot of users and want to batch-import them with a CSV file, see [Import Users](https://help.tableau.com/current/online/en-gb/users_import.htm).

### Add users manually

1. When you’re signed in to the Tableau Server site, select **Users**.
2. On the Users page, click Add Users and then click Add Users by Username.
    
    ![](/tableau/current/en-gb/guides/migration/en-gb/Img/users_add_online.png)
3. Select the authentication method that you want imported users to sign in to Tableau Cloud with. If no authentication is configured on the site, imported users will be assigned Tableau with the MFA authentication method.
    
    **Note:** You can go to the Users page to change users’ authentication type any time after you add them
4. In the **Enter usernames** text box, enter the users’ usernames (in email address format). If you add more than one user, separate each username with a semicolon.
    
    For example, _tdavis@example.com; jjohnson@example.com; hwilson@example.com_
5. Select a site role from the drop-down list, to assign that site role to all users you’re adding.
    
    For site role definitions, see [Set Users’ Site Roles](https://help.tableau.com/current/online/en-gb/users_site_roles.htm).
6. Click Add Users.

If a new user’s username is already associated with an account on tableau.com, the user is prompted to sign in using the existing email address and password for that account.

If a new user’s username is not already associated with an account on tableau.com, the user is prompted to provide a first and last name and a password.

Until the user provides these values, their entry in the Tableau Server user list shows the email address preceded by a period. For example:

`.snguyen@example.com`

After the user signs in, the entry is updated to show the full name. For example:

`Susan Nguyen`

## Migration workflow

This guide is organised according to a step-wise process for migrating to Tableau Cloud:

1. [Plan Your Migration](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part1.htm)
2. [Create and Configure a Tableau Cloud Site](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part2.htm)
3. [Migrate Virtual Connections](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part2-5.htm)
4. [Migrate Data Sources, Workbooks and Prep Flows to Tableau Cloud](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part3.htm)
5. [Recreate Refresh Schedules for Tableau Cloud](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part4.htm)
6. [Configure Permission and Content Access for Migrated Users](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part5.htm)
7. **You are here**: Add Users to Tableau Cloud
8. [End-User Migration Checklist](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part7.htm)