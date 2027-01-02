---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf4e0dfab82b89e4e9b5343574ecf5054474d80b7f59b297f9835f74dd016de8
title: Server Upgrade - Back Up Tableau Server
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server/server-upgrade-prepare-backup.md
canonical_url: https://help.tableau.com/v0.0/server/en-gb/server-upgrade-prepare-backup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 27916e5f8595eeb37fd5122d03a4070e6beddde256cd05a02e417a38f28b7039
description: Back up Tableau Server before beginning an upgrade.
---
[Skip to main content](#main-content)

# Server Upgrade - Back Up Tableau Server

We _strongly_ recommend that you make a backup of your installation of Tableau Server before beginning the upgrade process. A backup made before you start the upgrade provides data that you'll need to set up a test version of the upgraded environment, and it also gives you the ability recover if the upgrade process fails. Backups are not an included step during upgrades, except when the upgrade includes a minor version upgrade to PostGRES and then a pg-only upgrade is created for internal use during upgrade.

**Notes:** 

- We recommend you disable subscriptions and scheduling in your production environment immediately before taking the backup, and re-enable them after the backup is complete. Doing this will help avoid having your users receive duplicate subscriptions and email messages when you restore your backup in your test environment.
- The full backup can take a while if you have a large installation or a lot of extracts.
- Any changes made between the time you took the backup and the time you do the upgrade are lost because they aren't included in the backup.
- [Remove Unneeded Files](https://help.tableau.com/v0.0/server/en-gb/maintenance_cleanup.htm).

To back up server configuration data, use the `tsm settings` command.

When you use the `tsm maintenance backup` command, the current date is appended to the backup file:

tsm maintenance backup -f <backup\_file> -d

For more information, see [tsm maintenance backup](https://help.tableau.com/v0.0/server/en-gb/cli_maintenance_tsm.htm#tsm).

Continue to [Server Upgrade - Download Setup](https://help.tableau.com/v0.0/server/en-gb/server-upgrade-prepare-download-setup.htm).