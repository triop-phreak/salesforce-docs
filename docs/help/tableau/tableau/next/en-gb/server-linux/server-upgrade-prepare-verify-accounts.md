---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d854cf404f4ce08c20e7968525259623be5743489a28d6be60d5561091346cc9
title: Server Upgrade - Verify Accounts
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2181e6f515d2fef7c41713f97ccf9f4ac04a95c274bf71f57d9971cd0f39b95c
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[Skip to main content](#main-content)

# Server Upgrade - Verify Accounts

Before you upgrade Tableau Server, verify that the account you will use for running Tableau Server Setup has `sudo` access.

If your organisation uses an external identity store (LDAP or Active Directory), then it's a best practice to have the credentials or the keytab file for the account that is used to bind with LDAP.

Continue to [Server Upgrade - Back Up Tableau Server](https://help.tableau.com/v0.0/server-linux/en-gb/server-upgrade-prepare-backup.htm).