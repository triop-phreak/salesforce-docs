---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 002b07829134789c53de1e8c38c97b230e09c61e58770c503b8296dddcf877ee
title: Aborting a Running Backup in Dynamics Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_microsoft_abort_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_microsoft_abort_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 340a74732e6ea33ea399b69e2cf2444e2aabac912ddfed77f5b7345f47cfb61e
description: Use the Abort Backup feature when you want to stop a running Dynamics backup. If you discover errors during a backup or want to modify default options before the first backup is completed, you can stop a running backup.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Aborting a Running Backup in Dynamics Overview

Use the Abort Backup feature when you want to stop a running Dynamics backup. If you discover errors during a backup or want to modify default options before the first backup is completed, you can stop a running backup.

The common use cases for aborting a running backup include the following:

- An error in production data was discovered, and the user does not want backup to proceed before this data error is fixed.
- The running backup may slow down the execution of other jobs running concurrently, such as seeding and anonymization jobs, whose execution is currently more critical to the user.
- When creating a new service, a backup will automatically run. In some cases, users would like to modify the default backup options by adding optimization and/or exclusions before executing the first backup. Backing up files and attachments in the first backup takes longer than on subsequent backups.
- The user performed critical changes on their instance after the backup has already started to run and wants to run a more updated backup without having to wait for the current backup to complete.
- An aborted backup will change the service status from Success (Green) to Warning (Yellow) status. Once another backup completes, the status will change to Success (Green).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Only a Master Admin or a Business Unit Admin can abort backups. During the last stages of the backup, it cannot be aborted.