---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68102cbb3675010391af1ab1b3e300aad2d216ad55f72d74a6ff554a906699be
title: Essential Service Options in Backup & Recover for Dynamics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_microsoft_service_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_microsoft_service_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec98a9fa89e2f1f23edcadb8abdeaeaaa4c97cd831f62cb10c176dfe3fc86d18
description: From the Options tab, you can make specific configurations to optimize the Dynamics backup and tailor it to your business.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Essential Service Options in Backup & Recover for Dynamics

From the Options tab, you can make specific configurations to optimize the Dynamics backup and tailor it to your business.

## General

- Change the name and subtitle from the default names given when creating the backup service.
- Change the time and day for automatic backups.

## Data Classification

Select if Service contains production data.

## Blockchain Verify

To enable blockchain verification, select Set this service to Blockchain Verify.

After changing the General tab: click Save or click the three dots to select from:

- Pause or Archive the Service
- Delete the service and its backups.

## Retention

Edit your retention policy. See [Dynamics Backup Retention Policies](https://help.salesforce.com/s/articleView?id=platform.br_o_microsoft_retention_policies.htm&release=264.0.0&type=5 "Retention policies help you meet requirements for keeping data backed up. You can adjust retention periods and retain backups indefinitely when needed for legal procedures.").

## API Consumption

API Consumption allows you to control the limits for downloading files and using the bulk API separately.

Before increasing the limit, we suggest checking the API consumption limit in your environment to make sure you're within the allowed API limit.

If you get a warning for missing files and attachments, look at your API limits and increase them based on your organization's daily allowed API.

## Special Objects

- Select Backup Knowledge Articles and Save.
- To turn on Custom Big Objects, contact support.