---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62501cc2e4c731c6282be2dca4a4dc086d6340717143c1823dec111f5ee2cfd1
title: Add Users to a Site
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/sites_addusers.md
canonical_url: https://help.tableau.com/current/online/en-us/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c941ba8ebb8a00e3782bbed19168057aa20ffd38c80aff1df80cdb4f5cae0b5
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[Skip to main content](#main-content)

# Add Users to a Site

Everyone who needs to access Tableau Cloud—whether to browse, publish, edit content or administer the site—must be added as a user. Administrators have the following options for adding users:

- Enter users’ usernames (email addresses) individually.
- [Import Users](https://help.tableau.com/current/online/en-us/users_import.htm) via a CSV file that you create using the [CSV Import File Guidelines](https://help.tableau.com/current/online/en-us/csvguidelines.htm).

This topic is intended for site administrators and discusses how to add users at the site level. For cloud administrators adding users to Tableau Cloud Manager, see [Manage Users With Tableau Cloud Manager](https://help.tableau.com/current/online/en-us/cloud_manager_users.htm).

### Add users

1. When you’re signed in to the Tableau Cloud site, select **Users**.
2. On the Users page, click Add Users, and then click Add Users by Username.
    
    ![](/tableau/current/en-us/online/en-us/Img/users_add_online.png)
3. Select the authentication method that you want imported users to sign in to Tableau Cloud with. If no authentication is configured on the site, imported users will be assigned Tableau with MFA authentication method.
    
    **Note:** You can go to the Users page to change users’ authentication type any time after you add them
4. In the **Enter usernames** text box, enter the users’ usernames (in email address format). If you add more than one user, separate each username with a semicolon.
    
    For example, _tdavis@example.com; jjohnson@example.com; hwilson@example.com_
5. Select a site role from the drop-down list, to assign that site role to all users you’re adding.
    
    For site role definitions, see [Set Users’ Site Roles](https://help.tableau.com/current/online/en-us/users_site_roles.htm).
6. Click Add Users.

If a new user’s username is already associated with an account on tableau.com, the user is prompted to sign in using the existing email address and password for that account.

If a new user’s username is not already associated with an account on tableau.com, the user is prompted to provide a first and last name and a password.

Until the user provides these values, their entry in the Tableau Cloud user list shows the email address preceded by a period. For example:

`.snguyen@example.com`

After the user signs in, the entry is updated to show the full name. For example:

`Susan Nguyen`