---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a879032830114ba45af2b712efcfc1ea5e4b8c7786979e2b9c903aa2ff3b0515
title: UserAccessChange
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-useraccesschange.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-useraccesschange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16a21936428f2d23b9ff2c1f3d2d87be768bb7acafc8e07b0f78aa53114306dd
products:
  - Salesforce Platform
---
# UserAccessChange

Represents a change related to user access.

UserAccessChange records are created through different access-related operations. For example, being assigned to or removed from a permission set.

## Version

Introduced in API version 57.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- To access UserAccessChange records, users must have the View Setup and Configuration permission.

## Fields

### Source

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The source of the user access change. For example, `UserAccessPolicyId`.

