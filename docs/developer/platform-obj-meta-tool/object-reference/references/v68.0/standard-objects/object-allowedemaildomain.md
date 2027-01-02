---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37c179380fb9b444d04cffeb54170a3fe6389e1de0effdeff99bb974a4bfe3e3
title: AllowedEmailDomain
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-allowedemaildomain.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-allowedemaildomain.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2367e8dcae80ad3ca9c4edebf2e1f0449b6e55638d8f92ad430acf54f18bb55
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

