---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f089f459df7af0c79f987c957fb42fab592cb23423950350dc66be8d59a2c1f8
title: Server Upgrade - Back Up Tableau Server
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/server-upgrade-prepare-backup.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/server-upgrade-prepare-backup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7d9537602da36d9e591869f6d64f7e2ced2f143c06329fe62f6434a50302f010
description: Back up Tableau Server before beginning an upgrade.
---
[Skip to main content](#main-content)

# Server Upgrade - Back Up Tableau Server

We _strongly_ recommend that you make a backup of your installation of Tableau Server before beginning the upgrade process. A backup made before you start the upgrade provides data that you'll need to set up a test version of the upgraded environment, and it also gives you the ability recover if the upgrade process fails. Backups are not an included step during upgrades, except when the upgrade includes a minor version upgrade to PostGRES and then a pg-only upgrade is created for internal use during upgrade.

**Notes:** 

- We recommend you disable subscriptions and scheduling in your production environment immediately before taking the backup, and re-enable them after the backup is complete. Doing this will help avoid having your users receive duplicate subscriptions and email messages when you restore your backup in your test environment.
- The full backup can take a while if you have a large installation or a lot of extracts.
- Any changes made between the time you took the backup and the time you do the upgrade are lost because they aren't included in the backup.
- [Remove Unneeded Files](https://help.tableau.com/v0.0/server-linux/en-gb/maintenance_cleanup.htm).

To back up server configuration data, use the `tsm settings` command.

When you use the `tsm maintenance backup` command, the current date is appended to the backup file:

tsm maintenance backup -f <backup\_file> -d

For more information, see [tsm maintenance backup](https://help.tableau.com/v0.0/server-linux/en-gb/cli_maintenance_tsm.htm#tsm).

Continue to [Server Upgrade - Download Setup](https://help.tableau.com/v0.0/server-linux/en-gb/server-upgrade-prepare-download-setup.htm).