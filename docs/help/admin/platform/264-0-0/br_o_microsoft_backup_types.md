---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb49a33e114c173d19acd0a4ace5f72071639e23de051028a8c636bbf8807dbd
title: Backup Types for Dynamics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_microsoft_backup_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_microsoft_backup_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a023430274b2084212cbedf2346409655e6596f6fc7077d5079ac89e48956f3
description: Backup & Recover has several backup types to protect your company's data. The Own application provides clients with automatic daily backups of all Data services, including attachments, content documents, and Knowledge Base articles.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Backup Types for Dynamics

Backup & Recover has several backup types to protect your company's data. The Own application provides clients with automatic daily backups of all Data services, including attachments, content documents, and Knowledge Base articles.

## Automatic Backups

The Own application performs a full weekly backup followed by synthetic backups until the next full backup date, on a specified day and time of your choosing. You can rename the backup service as well as schedule the start time of the backup through the Options|General tab.

We recommend choosing a start time at the least busy period of the day or week. For example, Sunday 2:00 AM

Make sure your time zone is configured correctly: Select the Edit Profile tab and review your Time Zone setting.

## Full Backup

A Full Backup is taken by copying the full set of data. This takes longer than the synthetic full backup and is done periodically to maintain a high level of data integrity.

## Synthetic Full Backup

An incremental backup is taken and merged with a previous full or synthetic full backup to create an updated full backup, thereby reducing runtime and API consumption, while giving all the benefits of a full backup.

The CRM Admin must make sure that track changes is enabled for custom tables. Standard tables have track changes enabled. See [Enable change tracking to control data synchronization](https://learn.microsoft.com/en-us/power-platform/admin/enable-change-tracking-control-data-synchronization).

## Manual Backup

A manual, on-demand backup is a synthetic full backup triggered via a manual action.

There are three types of On-Demand backups to select from:

- Backup Now: Runs a manual backup on command.
- Backup now with label: Adds the option to name the manual backup upon creation.
- Backup now specific objects: Allows for specific objects to backup without hierarchy.

This type of backup should not be used as a restore point.