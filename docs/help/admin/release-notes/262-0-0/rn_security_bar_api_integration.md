---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02ff22d773f671210eaa2815683bcf07e24d9338751a8be5eb1af2d5bd3c3cdb
title: Manage Backup and Recover Next with REST APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_security_bar_api_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_bar_api_integration.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44a0274af9b7a2084890f2b41d29a45622c827815c7ea852e9737c837cfa3b64
description: Integrate Backup and Recover Next into your processes by using REST API endpoints. Run, cancel, and configure backups, view compare and restore activities, compare backup data, and retrieve audit event logs directly from custom apps.
products:
  - Cross Cloud
release: "262"
---
# Manage Backup and Recover Next with REST APIs

Integrate Backup and Recover Next into your processes by using REST API endpoints. Run, cancel, and configure backups, view compare and restore activities, compare backup data, and retrieve audit event logs directly from custom apps.

**Where:** This change applies to Lightning Experience.

**How:** Assign the permissions associated with the API actions. Create an external client app, enable OAuth and allow it to issue a JSON Web Token (JWT). Pass this JWT as a Bearer token in the Authorization header of the request.

#### See Also

- [_Salesforce Help_: Assign the Salesforce Backup & Recover Next Permissions](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_permissions.htm&language=en_US)
- [_Salesforce Developer Doc_: Authorization Through External Client Apps or Connected Apps and OAuth 2.0](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_oauth_and_connected_apps.htm)
- [_Salesforce Developer Doc_: Backup & Recover Next REST API](https://developer.salesforce.com/docs/platform/barn-api/overview)