---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7c1acb7d09d24ae0e30159cedeef961d4e232ff8d564fca7f20dc74d77857fd
title: PermissionSetGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-permissionsetgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionsetgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 314919a5d8458b47218cb20a267c19e772db8d4339fee3e717b1ec5a89f4eded
products:
  - Salesforce Platform
---
# PermissionSetGroup

Represents a group of permission sets and the permissions within them. Use permission set groups to organize permissions based on job functions or tasks. Then, you can package the groups as needed.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeObject()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Summer ’20 and later, to view this object, users must have one of these permissions:

- View Setup and Configuration
- Manage Session Permission Set Activations
- Assign Permission Sets
- To edit this object, users must have the Manage Profiles and Permission Sets permission.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The Permission Set Group description.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The permission set group name used in the API.

### HasActivationRequired

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 53.0
- **Description:** Indicates whether the permission set group requires an associated active session (`true`) or not (`false`). The default value is `false`.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The Permission Set Group language.
- **Possible values:**
  - **da** — da
  - **de** — de
  - **en_US** — en_US
  - **es** — es
  - **es_MX** — es_MX — Mexican)
  - **fi** — fi
  - **fr** — fr
  - **it** — it
  - **ja** — ja
  - **ko** — ko
  - **nl_NL** — nl_NL
  - **no** — no
  - **pt_BR** — pt_BR — Brazilian)
  - **ru** — ru
  - **sv** — sv
  - **th** — th
  - **zh_CN** — zh_CN — Simplified)
  - **zh_TW** — zh_TW — Traditional)

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The permission set group label for the aggregated permissions.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The permission set group namespace prefix.

### Status

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** Indicates permission set group recalculation status.
- **Possible values:**
  - **Updated** — Updated
  - **Outdated** — Outdated
  - **Updating** — Updating
  - **Failed** — Failed

## Usage

Use the PermissionSetGroup object to query existing permission set groups and to find which aggregated permissions are included in the group.

For example, to search for all object permissions in a permission set group named StandardAccountingUsers:

```
SELECT SObjectType
FROM ObjectPermissions
WHERE Parent.PermissionSetGroup.DeveloperName = 'StandardAccountingUsers'
```

To create a permission set group using REST API, you can submit a POST request.

```
POST
/services/data/v45.0/tooling/sobjects/PermissionSetGroup/

{
    "DeveloperName":"Sales", "MasterLabel": "sales_label"
}
```

