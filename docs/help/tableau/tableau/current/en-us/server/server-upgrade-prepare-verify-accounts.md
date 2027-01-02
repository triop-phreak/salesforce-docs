---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f105c9ae50b19d4149ce3013739b86e1ba15ba069928ccc477ab249c1d481791
title: Server Upgrade - Verify Accounts
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/current/server/en-us/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 379bffcebe86bd8d66d8e625c8f839b5cff9e1205c42f653e6fdbc0a41e8dfc3
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[Skip to main content](#main-content)

# Server Upgrade - Verify Accounts

Before you upgrade Tableau Server, verify that you have passwords for two accounts:

- An account that is a member of the local administrators group: The account that you use to install Tableau Server must be a member of the local administrators group.
- Run As service account: If your organization uses Active Directory as the identity store and/or if you have configured Tableau Server to connect to data sources in Active Directory, then it's a best practice to keep the Run As service account credentials at hand as you run upgrade.

Tableau Server Setup will not modify existing directory permissions during the upgrade process. But it's a best practice to verify any non-default permission configurations before you run Setup:

- If you have installed Tableau Server on to a non-default drive (default is typically `C:\Program Files`), then verify that permissions for the Run As service account are compliant with the required permissions specified in [Installing in a non-default location](https://help.tableau.com/current/server/en-us/runas_confirm_read_ex.htm#Installi).
- In addition, if you have scoped permissions on the computer running Tableau Server, verify that those permissions are compliant with the required directory permissions specified in [Windows Accounts and Permissions](https://help.tableau.com/current/server/en-us/security_windows_accounts_perms.htm).

Continue to [Server Upgrade - Back Up Tableau Server](https://help.tableau.com/current/server/en-us/server-upgrade-prepare-backup.htm).