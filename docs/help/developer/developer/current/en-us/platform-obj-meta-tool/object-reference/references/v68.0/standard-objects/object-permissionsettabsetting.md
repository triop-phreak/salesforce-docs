---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cdbce7eb02f11c5d3fe255a61edfb0f5770bcdfc7c4ab9e73eec87cf53c2aba0
title: PermissionSetTabSetting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-permissionsettabsetting.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionsettabsetting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0fb4f48b26d3b872fbd4dca9b2e1e55fa21fdc7a852b2188c28c1e447dde3f39
products:
  - Salesforce Platform
---
# PermissionSetTabSetting

Represents a permission set tab setting. Requires the View Setup permission. Use this object to query all tab settings of the permission set.

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Spring ’20 and later, only users with "View Setup and Configuration" permission can access this object.

## Fields

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, Sort
- **Description:** The tab name.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The permission set Id.

This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [MutingPermissionSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mutingpermissionset.html), [PermissionSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionset.html)

### Visibility

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates whether the tab is visible by default.
- **Possible values:**
  - **DefaultOff** — DefaultOff
  - **DefaultOn** — DefaultOn

## Usage

Use the PermissionSetTabSetting object to find tab setting visibility settings, parent permission sets, and so forth.

For example, to find the visibility setting of a tab named “standard-Lead,” do something like the following.

```
SELECT Visibility 
FROM PermissionSetTabSetting
WHERE Name = 'standard-Lead'
```

