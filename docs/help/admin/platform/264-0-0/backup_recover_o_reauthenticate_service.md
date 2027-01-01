---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 918eefeb0f6647cd61ce0b248e80b5dfa9f2d7c9812b42a2775c4fd19e8da2df
title: Reauthenticate Salesforce Services in Backup & Recover for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_reauthenticate_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_reauthenticate_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ce4ada39ac96476552df5851b8acd765f7e5c6e2c12866b3e976a07989f239e
description: If you get a message about an inactive Authenticated User, a revoked token or an authentication error, you can restore access and functionality by reauthenticating the Salesforce Authenticated User.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Reauthenticate Salesforce Services in Backup & Recover for Salesforce

If you get a message about an inactive Authenticated User, a revoked token or an authentication error, you can restore access and functionality by reauthenticating the Salesforce Authenticated User.

1. Select the backup service that encountered an error.
2. Go to the **Dashboard** tab.
3. Click **Re-Authenticate Service**.
    
    You are prompted to authenticate with Salesforce, authorizing Own to access your org using OAuth.
    
    After authentication, a success message appears, and the service is re-authenticated.