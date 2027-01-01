---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 497e7bfe63c420d6bc4dcf5c5cffb605b124957503d4196ba70fded21aa31863
title: Aborting a Running Backup in Backup & Recover for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_abort_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_abort_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64922aa251038c089134be90cca55222f2070a8e2bd390918deea3c7989069cf
description: If you discover errors during a Salesforce backup or want to modify the default options before the first backup is completed, you can stop a running backup.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Aborting a Running Backup in Backup & Recover for Salesforce

If you discover errors during a Salesforce backup or want to modify the default options before the first backup is completed, you can stop a running backup.

The common use cases for aborting a running backup include the following:

- An error in production data was discovered, and you don't want backup to proceed before this data error is fixed.
- The running backup slows down the execution of other jobs running concurrently, such as seeding and anonymization jobs, whose execution is more critical.
- When you create a new service, a backup automatically runs. In some cases, you want to modify the default backup options by optimizing the backup or adding exclusions before executing the first backup. Note that backing up files and attachments in the first backup takes longer than on subsequent backups.
- You performed critical changes on your instance after the backup started to run, and you want to run a more updated backup without having to wait for the current backup to complete.

An aborted backup changes the service status from Success (Green) to Warning (Yellow). After another backup completes, the status changes to Success (Green).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Only a Master Admin or a Business Unit Admin can abort backups. During the last stages of the backup, it cannot be aborted.

- **[Abort a Running Backup in Backup & Recover for Salesforce](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_abort_backup.htm&release=264.0.0&type=5)**  
    Stop a running Salesforce backup to fix an error in production data, to modify default backup options, or if the backup process slows down other critical jobs.