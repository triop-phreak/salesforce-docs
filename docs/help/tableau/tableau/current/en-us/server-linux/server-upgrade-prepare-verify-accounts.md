---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c148e957e2949cd39e88460e45b837c42f495ef8d07314d4ef4cffb001b95b1e
title: Server Upgrade - Verify Accounts
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d924ac8e81c5037aeeed1dfd338eb2fb524987b409c828740ac418cdb95dde9
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[Skip to main content](#main-content)

# Server Upgrade - Verify Accounts

Before you upgrade Tableau Server, verify that the account you will use for running Tableau Server Setup has `sudo` access.

If your organization uses an external identity store (LDAP or Active Directory), then it's a best practice to have the credentials or the keytab file for the account that is used to bind with LDAP.

Continue to [Server Upgrade - Back Up Tableau Server](https://help.tableau.com/current/server-linux/en-us/server-upgrade-prepare-backup.htm).