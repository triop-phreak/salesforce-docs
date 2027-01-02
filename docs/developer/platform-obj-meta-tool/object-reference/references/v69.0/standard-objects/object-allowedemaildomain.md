---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef263f6520def3a531a7ed999dd1314223b547cb272cae08c55415b346e024fa
title: AllowedEmailDomain
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-allowedemaildomain.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-allowedemaildomain.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3b1ec68024605987e4afb06dabcb17b9f7bddcf42f3dfc7eac302301a57913f
products:
  - Salesforce Platform
---

# AllowedEmailDomain

Represents an allowed email domain for users in your organization. You can define an allowlist to restrict the email domains allowed in a user’s `Email` field.

## Version

Introduced in API version 29.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- You must have the “Manage Internal Users” user permission to use this object.

  **note:** If you don't see this object, contact your Salesforce representative to enable it.

## Fields

### Domain

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** An allowed email domain for users.

