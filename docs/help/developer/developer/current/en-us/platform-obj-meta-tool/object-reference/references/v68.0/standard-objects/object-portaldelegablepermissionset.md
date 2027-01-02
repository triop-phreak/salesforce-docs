---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc29c3a4d0668eab93e9c135f781ed37a331735444d376b4abcf860e32bcab3e
title: PortalDelegablePermissionSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-portaldelegablepermissionset.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-portaldelegablepermissionset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ab586adaeaaa6f457a1e888a80ac99cc4543f81293036bfc26467e0827cd1c9
products:
  - Salesforce Platform
---
# PortalDelegablePermissionSet

PortalDelegablePermissionSet is a base platform object used to store permission sets that can be assigned by a delegated portal/external user admin (DPUA) to portal users.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The unique string used to identify the record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language used in the org.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The unique string to identify the record.

### PermissionSetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique ID of the permission set the DPUA profile can assign to other portal users.
- **Relationship name:** PermissionSet
- **Relationship type:** relationship
- **Refers to:** [PermissionSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionset.html)

### ProfileId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the DPUA profile.
- **Relationship name:** Profile
- **Relationship type:** relationship
- **Refers to:** [Profile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profile.html)

