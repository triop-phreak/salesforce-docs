---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f4ccad345704244a14b24c18214601c15df03da52816273e356b598f96acc36
title: Server Upgrade - Verify Accounts
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 66feabbbd526d9cc144c341d12de67625e22a1e1c97b87d3935593c27df7ee82
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[Skip to main content](#main-content)

# Server Upgrade - Verify Accounts

Before you upgrade Tableau Server, verify that the account you will use for running Tableau Server Setup has `sudo` access.

If your organization uses an external identity store (LDAP or Active Directory), then it's a best practice to have the credentials or the keytab file for the account that is used to bind with LDAP.

Continue to [Server Upgrade - Back Up Tableau Server](https://help.tableau.com/v0.0/server-linux/en-us/server-upgrade-prepare-backup.htm).