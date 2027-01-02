---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ccf9edc4cbb35fe5a5d0092f355e9ada0551fed70d355b0a1a5119de23965b2
title: Server Upgrade - Verify Accounts
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e708dab3b8cb74da7e90a2c53561f001a9c63f289988c5336b44a04469dd4e0d
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[Skip to main content](#main-content)

# Server Upgrade - Verify Accounts

Before you upgrade Tableau Server, verify that the account you will use for running Tableau Server Setup has `sudo` access.

If your organisation uses an external identity store (LDAP or Active Directory), then it's a best practice to have the credentials or the keytab file for the account that is used to bind with LDAP.

Continue to [Server Upgrade - Back Up Tableau Server](https://help.tableau.com/current/server-linux/en-gb/server-upgrade-prepare-backup.htm).