---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aeb5f04c8413d736ac4cc39b2f54eb55964d78ebd5c53b4971044203060ebebe
title: Schedule Automatic Backups in Backup & Recover for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_configure_auto_backups.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_configure_auto_backups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9ade6c8322bdd352c80861851258fbd22a39ff55bb861f7b9e92462dbdc0d0a
description: Specify the time to run Salesforce automatic backups, such as during off-peak hours, to minimize the impact on system performance.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Schedule Automatic Backups in Backup & Recover for Salesforce

Specify the time to run Salesforce automatic backups, such as during off-peak hours, to minimize the impact on system performance.

1. Under the Options menu, select **General**.
2. Select the time you want the daily backup to begin.
3. Select the day you want the full backup to run.

Data Classification: Select whether the service contains production data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Changes to Daylight Savings Time trigger a backup, and could create two backups for that day. The latter of the backups will eventually be deleted, to maintain a backup per day.