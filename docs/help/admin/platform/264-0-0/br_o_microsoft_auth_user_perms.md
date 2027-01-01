---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53eea47422cd0166b631a8e70879997bc72f36c0ff42e1c9249cda02cae56926
title: Dynamics Authenticated User Permission Requirements for Backup & Recover
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_microsoft_auth_user_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_microsoft_auth_user_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16696a42ee5766f1a23103ebf2381dc9793b7ce7f6bb04b22f6dca30716f1493
description: The Authenticated User connects your Backup & Recover application to a client's Dataverse environment. Having a dedicated integration user enhances security, improves audit trails, and avoids API concurrency collisions.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Dynamics Authenticated User Permission Requirements for Backup & Recover

The Authenticated User connects your Backup & Recover application to a client's Dataverse environment. Having a dedicated integration user enhances security, improves audit trails, and avoids API concurrency collisions.

Own leverages the Dataverse WEB API to perform a backup and restore of your Dynamics data.

As a best practice, Own recommends having a dedicated user provisioned specifically for Own. This should be enabled to enhance security and audit log capabilities, as well as assist to avoid API concurrency collisions, and other problems that may occur due to with the same user issues.

For the authentication user to be applicable for backup and recovery in Dynamics, they have to be assigned the System Administrator security role in the destination environment.

Authenticated User = The user that the Own platform uses to connect to the client's Dataverse environment.

See [Security roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges?tabs=new).