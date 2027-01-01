---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cf369d1abef3ec5590b81ffe1d09fc2e4bce7825922e4178e575e7caa4e422f
title: Shield Extension Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/shield_ext_config_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.shield_ext_config_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2900bce09764b54385f59ff22884ed1f413d610b078e74f8440520c6fcb58f3e
description: The Shield Extension Config tab contains configuration options for the Shield Extension. Users with the appropriate permissions can modify various settings such as encryption fields and analysis scheduling.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Shield Extension Configuration

The Shield Extension Config tab contains configuration options for the Shield Extension. Users with the appropriate permissions can modify various settings such as encryption fields and analysis scheduling.

## Org Info

Displays the current organization information. The org stats displayed here are a summary of the entire org. The counts displayed on individual feature tabs may differ because of automatic filtering based on the selected feature.

## Platform Encryption

Secure always supports two releases of Salesforce. This is for when sandboxes have been upgraded to the newest version, but production Orgs are still running an older version. Each release of Salesforce includes updates to Shield Platform Encryption. This ensures the Org is running the rules engine against the correct API version for accurate results. Salesforce makes beta or pilot features available for early adopters. The rules engine can also be updated to show that encryption of managed package fields is enabled.

## Data Migration

This feature provides the ability to import and export the following policies between Orgs:

- Data Sensitivity Level
- Compliance Categorization
- Usage
- Risk Ratings
- Scoring Policy Configurations

The export file name must start with "PolicyMigrationExport" or the wizard does not recognize it as a valid file. Manually changing the data of the export file invalidates the file and it can no longer be used for importing.

## Schedules

Automated schedules and snapshots can be setup for the following:

- Platform Encryption Analysis
- History Retention Policy