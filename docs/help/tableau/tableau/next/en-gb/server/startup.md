---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fea79ec13cd1f25faff5e990b7c0d1ed441cce6a8f44e16510e2cfb9db92aa42
title: Add an Administrator Account
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server/startup.md
canonical_url: https://help.tableau.com/v0.0/server/en-gb/startup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84c08b6ee8977a31e1941fa430b7c9da6b211a5648ac14117651fec4779447c3
description: Add the initial administrator account to activate Tableau Server.
---
[Skip to main content](#main-content)

# Add an Administrator Account

The final step in activating Tableau Server is to add the initial administrator account. The administrator will have all access to the server including the ability to manage users, groups and projects.

The server must be running when you create the initial admin user.

If you have configured the Tableau Server identity store to use LDAP or Active Directory, then the initial administrative user that you specify must be an account in the directory. The initial administrative user is generally distinct from the user account on the Tableau Server computer that you use to run `tsm`.

However, these accounts can be the same if you have configured the Tableau Server identity store to use Active Directory and the initial admin user is a member of the local administrator group on the Tableau Server computer.

## Prerequisites

Before proceeding with the procedures in this topic, complete the following prerequisites as outlined in [Install and Configure Tableau Server](https://help.tableau.com/v0.0/server/en-gb/install_config_top.htm):

- [Install TSM](https://help.tableau.com/v0.0/server/en-gb/setup.htm)
- [Activate and Register Tableau Server](https://help.tableau.com/v0.0/server/en-gb/activate.htm)
- [Configure Initial Node Settings](https://help.tableau.com/v0.0/server/en-gb/config_general.htm)

After Tableau Server is finished initialising, the installation program will display a page to create the Tableau Server administrator.

- If you configured a local identity store during setup, then specify a name and password that you want to use.
- If you configured a LDAP or Active Directory identity store during setup, then you must specify a user account that is a member of the directory.
- The `username` value cannot include an at sign (@) unless the username suffix matches Tableau Server's primary domain. For example, if Tableau Server connects to domain "myco.com", a username of "user@example.com@myco.com" cannot be used.

If you are installing remotely, then you must sign in to TSM on the physical computer where Tableau Server is installing, or you can access the computer remotely and run the tabcmd [initialuser](https://help.tableau.com/v0.0/server/en-gb/tabcmd_cmd.htm#initialu) command from a shell.

You must create the initial administrative account for Tableau Server.

- If you configured a local identity store during setup, then specify a name and password that you want to use.
- If you configured a LDAP or Active Directory identity store during setup, then you must specify a user account that is a member of the directory.
- The `username` value cannot include an at sign (@) unless the username suffix matches Tableau Server's primary domain. For example, if Tableau Server connects to domain "myco.com", a username of "user@example.com@myco.com" cannot be used.

To create the initial user, run the following `tabcmd` command:

`tabcmd initialuser --server http://localhost --username "<new-admin-username>"`

For example:

`tabcmd initialuser --server http://localhost --username "tableau-admin"`

If you are running the HTTP protocol on a port other than 80, specify the port after the host name, for example: `--server http://localhost:8080`.

After you run the command, the shell will prompt for an administrative password.

## Next steps

After you have created the Tableau Server administrator account, continue your deployment by working through the configuration topics at [Post Installation Tasks](https://help.tableau.com/v0.0/server/en-gb/config_post_install.htm).