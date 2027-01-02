---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53aa9a0ed2aad86c05e62c0a562d7e896bec15629541e678aa349cd1e3e16119
title: UserAsstCpblMsgSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userasstcpblmsgsession.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userasstcpblmsgsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96f783f8637b202b107f98125e1e537042e754eefd749f05ecfae08a4fa90553
products:
  - Salesforce Platform
---
# UserAsstCpblMsgSession

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### MessagingSessionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** MessagingSession
- **Relationship type:** relationship
- **Refers to:** [MessagingSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingsession.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the UserAsstCpblMsgSession.

### UserAssistanceCapabilityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** UserAssistanceCapability
- **Relationship type:** relationship
- **Refers to:** [UserAssistanceCapability](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userassistancecapability.html)

