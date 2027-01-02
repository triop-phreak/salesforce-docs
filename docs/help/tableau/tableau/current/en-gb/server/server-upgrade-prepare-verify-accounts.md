---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad5912f2d70f4f71d4c77aa04cbbdd9b248094db1a3b21ed0db58a98e55252a6
title: Server Upgrade - Verify Accounts
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/current/server/en-gb/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 41973418a1feb39773da7c6470ed7d87a244c51ffbc6f283f6e91a61e242728e
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[Skip to main content](#main-content)

# Server Upgrade - Verify Accounts

Before you upgrade Tableau Server, verify that you have passwords for two accounts:

- An account that is a member of the local administrators group: The account that you use to install Tableau Server must be a member of the local administrators group.
- Run As service account: If your organisation uses Active Directory as the identity store and/or if you have configured Tableau Server to connect to data sources in Active Directory, then it's a best practice to keep the Run As service account credentials at hand as you run upgrade.

Tableau Server Setup will not modify existing directory permissions during the upgrade process. But it's a best practice to verify any non-default permission configurations before you run Setup:

- If you have installed Tableau Server on to a non-default drive (default is typically `C:\Program Files`), then verify that permissions for the Run As service account are compliant with the required permissions specified in [Installing in a non-default location](https://help.tableau.com/current/server/en-gb/runas_confirm_read_ex.htm#Installi).
- In addition, if you have scoped permissions on the computer running Tableau Server, verify that those permissions are compliant with the required directory permissions specified in [Windows Accounts and Permissions](https://help.tableau.com/current/server/en-gb/security_windows_accounts_perms.htm).

Continue to [Server Upgrade - Back Up Tableau Server](https://help.tableau.com/current/server/en-gb/server-upgrade-prepare-backup.htm).