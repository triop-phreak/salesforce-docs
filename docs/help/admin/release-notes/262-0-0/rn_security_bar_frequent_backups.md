---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7842e70639c66b39e34b5ac7aa2a2fd0a18dfa66be864538c55efdc578d02100
title: Run Backups Multiple Times a Day
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_security_bar_frequent_backups.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_bar_frequent_backups.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa9ad1c66ecca5272e4bceb502895bf9b573b138394c234a773339b8188d1165
description: Protect your organization's data with more frequent backups in Backup & Recover Next. Choose how often to automatically run your backups in a day, up to every hour. These backups use a new dedicated retention tier with a default of 14 days (configurable from 1 to 30 days).
products:
  - Cross Cloud
release: "262"
---
# Run Backups Multiple Times a Day

Protect your organization's data with more frequent backups in Backup & Recover Next. Choose how often to automatically run your backups in a day, up to every hour. These backups use a new dedicated retention tier with a default of 14 days (configurable from 1 to 30 days).

**Where:** This change applies to Lightning Experience.

**How:** From the Schedule Settings page, configure your backup frequency. Backups start at the next scheduled slot based on your configuration. If a backup is still running when the next one is scheduled to start, the system skips the overlapping backup to prevent conflicts.