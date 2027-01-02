---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a60a45662c6f77341c3cc1ae655904e186612b583922f091465916ab18d7187e
title: DelegateGroupGrant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-delegategroupgrant.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-delegategroupgrant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7afa482ec90225b0debf09e0c20f9264b9d13630fe7f10708c6f1a054f25d90b
products:
  - Salesforce Platform
---
# DelegateGroupGrant

Represents a Delegate Group Grant, indicating permissions granted to a delegate group.

## Version

Introduced in API version 57.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### DelegateGroupId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The id for the associated delegate group.
- **Relationship name:** DelegateGroupId
- **Relationship type:** relationship
- **Refers to:** [DelegateGroup](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-delegategroup.html)

### GrantedId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The id for the associated object granted to the delegate group.

This field is a polymorphic relationship field.
- **Relationship name:** GrantedId
- **Relationship type:** polymorphic
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-user.html), UserRole, [Profile](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-profile.html), CustomEntityDefinition, [PermissionSet](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-permissionset.html), [Group](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-group.html), [PermissionSetGroup](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-permissionsetgroup.html)

### KeyPrefix

- **Type:** string
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort
- **Description:** The prefix of the object id that designates the object type.

