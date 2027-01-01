---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f0922a8942562cc07ecfa7836dc84f9accd3be547eb71b09836a295ec6dbcad
title: Audit Log
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_audit_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_audit_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a876294ff2c824d9188418b2ea7ad6887966c933fe8008bbe8f169203eb111bd
description: The audit log provides admins with a detailed record of recent events for all users.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Audit Log

The audit log provides admins with a detailed record of recent events for all users.

## Events Recorded in the Audit Log

The log records various events, including but not limited to:

- User logins and logouts
- Jobs or reports viewed by users
- On-demand backups
- Creation of smart alerts
- Data Privacy subject requests
- Adding, deleting, and archiving services
- Initiation of jobs for data restore, data compare, and replicate
- Adding, removing, or updating users or business units
- Changes to security settings (for example, enabling or disabling SSO, MFA, or IP Restrictions)
- Generating, revoking, and using API Tokens

## Log Entry Details

Each log entry includes the user who initiated the action, the timestamp and the IP address.

## Admin Features

Admins can filter the results by user or service, and download the events as a CSV file that starts with the latest logged event and has a file size limit of 10KB.

## Accessing the Audit Log

To access the audit log, go to Auditing in Account Settings.