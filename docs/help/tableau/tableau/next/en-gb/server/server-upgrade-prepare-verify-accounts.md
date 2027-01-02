---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 246e6832b8d91710f5aaf5a9aefc36a67c23ac577318d5bc126bcfd0ca0ac7bc
title: Server Upgrade - Verify Accounts
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/v0.0/server/en-gb/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3cce7d93ac284ee1e9d4ca43d0a3776e890f135649da2c47e3eb4feb379a677
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[Skip to main content](#main-content)

# Server Upgrade - Verify Accounts

Before you upgrade Tableau Server, verify that you have passwords for two accounts:

- An account that is a member of the local administrators group: The account that you use to install Tableau Server must be a member of the local administrators group.
- Run As service account: If your organisation uses Active Directory as the identity store and/or if you have configured Tableau Server to connect to data sources in Active Directory, then it's a best practice to keep the Run As service account credentials at hand as you run upgrade.

Tableau Server Setup will not modify existing directory permissions during the upgrade process. But it's a best practice to verify any non-default permission configurations before you run Setup:

- If you have installed Tableau Server on to a non-default drive (default is typically `C:\Program Files`), then verify that permissions for the Run As service account are compliant with the required permissions specified in [Installing in a non-default location](https://help.tableau.com/v0.0/server/en-gb/runas_confirm_read_ex.htm#Installi).
- In addition, if you have scoped permissions on the computer running Tableau Server, verify that those permissions are compliant with the required directory permissions specified in [Windows Accounts and Permissions](https://help.tableau.com/v0.0/server/en-gb/security_windows_accounts_perms.htm).

Continue to [Server Upgrade - Back Up Tableau Server](https://help.tableau.com/v0.0/server/en-gb/server-upgrade-prepare-backup.htm).