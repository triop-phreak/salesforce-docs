---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 596be4231fe6159121b86e3887ab80dc58f0e1ea2005d950715fb4ae35580bc0
title: PermissionSetGroupComponent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-permissionsetgroupcomponent.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-permissionsetgroupcomponent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b11a6eb83a65b5f222056150eaaa3fc90d6db82300748ac9e08c83585ef63345
products:
  - Salesforce Platform
---

# PermissionSetGroupComponent

A junction object that relates the PermissionSetGroup and PermissionSet objects via their respective IDs; enables permission set group recalculation to determine the aggregated permissions for the group.

## Version

Introduced in API version 41.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `POST`, `Query`

## Special Access Rules
- As of Spring ’20 and later, only users with the View Setup and Configuration permission can access this object.

## Fields

### PermissionSetGroupId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the permission set group containing the permission set component.
- **Relationship name:** PermissionSetGroup
- **Relationship type:** relationship
- **Refers to:** [PermissionSetGroup](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-permissionsetgroup.html)

### PermissionSetId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the permission set.
- **Relationship name:** PermissionSet
- **Relationship type:** polymorphic
- **Refers to:** MutingPermissionSet, [PermissionSet](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-permissionset.html)

## Usage

Use the PermissionSetGroupComponent object to add members to or delete members from a permission set group, or to query for group members.

