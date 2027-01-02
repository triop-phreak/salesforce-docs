---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f4b6f0544cafefc4ec1ef63755d475b2213dbb607b5c35e39e07d524844ab4c
title: UserPermissionAccess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-userpermissionaccess.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userpermissionaccess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a10319e3090a534dfe018e48b76679323bba18ae1bd9ae7937e5c5216fcef868
products:
  - Salesforce Platform
---
# UserPermissionAccess

Represents the permissions accessibility for a current user.

## Version

Introduced in API version 41.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### LastCacheUpdate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The last modified date and time of either the user info or org info, whichever is later.

### Permissions&lt;PermissionName&gt;

- **Type:** boolean
- **Properties:** Filter
- **Description:** The name of the permission, such as `PermissionsActivateContract` or `PermissionsAuthorApex` and whether it’s available to the user (`true`) or not (`false`).

## Usage

API users without `PermissionsViewSetup` can use this object to check if their own sessions have access to a feature.

