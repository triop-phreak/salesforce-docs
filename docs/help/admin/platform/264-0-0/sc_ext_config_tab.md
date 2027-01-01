---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f34590d5d87019254505de98496532b34c3397f08d783cd385b6aa0e9c27e92f
title: Security Center Extension Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/sc_ext_config_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.sc_ext_config_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c896a18a0519ee8a5f6a1c591a56048bd9a58b62ef950bd8f08004ca8e92da62
description: The Security Center Extension Config tab contains configuration options for the Security Center Extension. Users with the appropriate permissions can manage settings and configurations so that the extension operates according to the organization's specific security requirements and preferences.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Security Center Extension Configuration

The Security Center Extension Config tab contains configuration options for the Security Center Extension. Users with the appropriate permissions can manage settings and configurations so that the extension operates according to the organization's specific security requirements and preferences.

## Org Info

Displays the current organization information. The org stats displayed here are a summary of the entire org. The counts displayed on individual feature tabs may differ because of automatic filtering based on the selected feature.

## General

These are general settings related to Secure. Users can enable the ability to sync the classification levels from Secure to the Salesforce metadata, and use Salesforce files if the Org has problems with Salesforce attachments.

## Data Migration

This feature provides the ability to import and export the following policies between Orgs:

- Data Sensitivity Level
- Compliance Categorization
- Usage
- Risk Ratings
- Scoring Policy Configurations

The export file name must start with "PolicyMigrationExport" or the wizard does not recognize it as a valid file. Manually changing the data of the export file invalidates the file and it can no longer be used for importing.

## Alerts

Create, customize, and subscribe to Security Insights Reports, changes to Insight Scores, Integration settings, and changes to High Risk Permissions.

## Policies

Create and manage the Classification levels within the Org, including Sensitivity and Compliance Categorization, and configure the High Risk Permissions of the org. Default levels are available and custom levels can be created.

## Schedules

Automated schedules and snapshots can be setup within Secure for the following:

- Data Classification
- Security Insights
- Fill Rates Analysis