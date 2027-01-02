---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19687131050d16f28571e869a177cc40d5e447d418c6e48ca6eb9a355b13d226
title: PermissionSetGroupComponent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-permissionsetgroupcomponent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionsetgroupcomponent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eaa3b306cdaa30f06839e1a4abe757604ce9a7fc45897aad24a3a6d207c2fd82
products:
  - Salesforce Platform
---
# PermissionSetGroupComponent

A junction object that relates the PermissionSetGroup and PermissionSet objects via their respective IDs; enables permission set group recalculation to determine the aggregated permissions for the group.

PermissionSetGroupComponent is a child object of PermissionSet and PermissionSetGroup.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeSObject()`, `query()`, `retrieve()`

## Special Access Rules
- As of Spring ’20 and later, only users with the "View Setup and Configuration" permission can access this object.

## Fields

### PermissionSetGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The unique permission set group ID.

This is a relationship field.
- **Relationship name:** PermissionSetGroup
- **Relationship type:** relationship
- **Refers to:** [PermissionSetGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionsetgroup.html)

### PermissionSetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The unique permission set ID of a permission set in a permission set group.

This is a relationship field.
- **Relationship name:** PermissionSet
- **Relationship type:** polymorphic
- **Refers to:** [MutingPermissionSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mutingpermissionset.html), [PermissionSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionset.html)

## Usage

Use the PermissionSetGroupComponent object to add members to or delete members from a permission set group, or to query for group members.

