---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91a40747e54b7fdf360b6c5c71a62f78d387bfe35493e872e10d3744c92c1912
title: PermissionDependency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-permissiondependency.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-permissiondependency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c7a9426f22e6b8f2fd684db5157e9965c65a90d0cdd0d1fc55cbdf901f03fff
products:
  - Salesforce Platform
---

# PermissionDependency

Represents permission dependencies for a specified permission. For example, return all child dependencies for the Modify All Data permission.

## Version

Introduced in API version 46.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`

## Supported REST API Methods

`Query`

## Special Access Rules
- As of Summer ’20 and later, only users with View Setup and Configuration permission can access this object.

## Fields

### Permission

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The permission that depends on other permissions to be enabled. For example, the permission might be Modify All Data, which requires View All Data and other permissions to be enabled.

### PermissionType

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The permission type. For example, user permissions, such as View All Data, or object permissions.

### RequiredPermission

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The permission that is required to be enabled for the dependent permission to be enabled.

### RequiredPermissionType

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The permission type. For example, user permissions, such as View All Data, or object permissions.

## Usage

Use the PermissionDependency object to find the permissions on which a specified permission is dependent.

