---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccc34ddf7d397172725eaa4c58921afcfdae89df5de821b01054d4915c8f345b
title: Prevent Scheduled Instance Backups on Production and Development Instances
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_prevent_scheduled_instantce_backups.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_prevent_scheduled_instantce_backups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbe820b5f148a24c832b65c8aa362d70a4b4f8d6b4ad75c12bdb2d10c4a1b39e
description: Scheduled instance backups are available only for staging instances. Existing configurations on PRD and DEV have been removed and a new custom job is now available for each configuration.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Prevent Scheduled Instance Backups on Production and Development Instances

Scheduled instance backups are available only for staging instances. Existing configurations on PRD and DEV have been removed and a new custom job is now available for each configuration.

How: The job uses the following naming format.

`instance-backup-sfcc-<backup configuration name>`

The new jobs allow a single backup file for each job. Backups created by a job overwrite existing files. Salesforce recommends that you check if new custom jobs with the instance-backup-sfcc- prefix are present in the jobs UI and if you can disable or remove them.