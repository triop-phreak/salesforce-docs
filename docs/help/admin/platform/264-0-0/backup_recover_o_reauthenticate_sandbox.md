---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf18a0aa86053b71a6be2855db76bc3f7eb801027ca4c869730cf8a2d7f42eb4
title: Back Up a Refreshed Salesforce Sandbox in Backup & Recover for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_reauthenticate_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_reauthenticate_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 600585d40605c1bffe8c528da5be842588afa7e793ee65a0c2ae8fed39d8d998
description: When you refresh a Salesforce sandbox, create a backup service for it. The refresh assigns a new org ID, so the original service no longer connects to the sandbox.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Back Up a Refreshed Salesforce Sandbox in Backup & Recover for Salesforce

When you refresh a Salesforce sandbox, create a backup service for it. The refresh assigns a new org ID, so the original service no longer connects to the sandbox.

When you refresh a sandbox in Salesforce, the refresh creates a sandbox with a new org ID. The original backup service keeps the old org ID, so it no longer connects to the refreshed sandbox. If you reauthenticate the original service, Backup & Recover returns the error The authorized Org is different from the service's Original Org. To back up the refreshed sandbox, create a service.

1. Refresh the sandbox in Salesforce.
2. In Backup & Recover, add a service for the refreshed sandbox.
    
    Follow the steps in [Back Up Your Data with Backup & Recover for Salesforce](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_add_services.htm&release=264.0.0&type=5 "Safeguard your critical business information by adding a backup service to your account. Each service you add can back up Salesforce production data, production metadata, sandbox data, or sandbox metadata. Backups then run automatically, securing your data so it can be recovered.") and select the Sandbox Data or Sandbox Metadata service type.
3. Archive the old service on the Options tab, under General.
    
    Archiving the old service stops Backup & Recover from backing up the old service and generating errors.

This process applies only to sandbox environments.