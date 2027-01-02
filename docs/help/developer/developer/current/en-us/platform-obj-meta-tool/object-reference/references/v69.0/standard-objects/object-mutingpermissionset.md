---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00a59f56ef884cf60f4d5e79e7d50a216e15ee27b83dc41410401165823595b4
title: MutingPermissionSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-mutingpermissionset.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mutingpermissionset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 501a13271fb0a091baf819425773917b26027a80e4b195e8742976e97dabb947
products:
  - Salesforce Platform
---
# MutingPermissionSet

Represents a set of disabled permissions and is used in conjunction with PermissionSetGroup.

Use a muting permission set with a permission set group to mute certain permissions. For instance, you have a subscriber org using a managed package that contains a permission set group. To use the existing permission set group, the subscriber org can disable specific permissions with a muting permission set. Or, perhaps you have a permission set group that contains several permission sets managed by different departments. Use a muting permission set to disable specific permissions based on your organization's needs.

## Version

Introduced in API version 46.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Summer ’20 and later, only users who have one of these permissions can access this object:

- View Setup and Configuration
- Manage Session Permission Set Activations
- Assign Permission Sets

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

  **note:** When creating large sets of data, always specify a unique DeveloperName for each record. If no DeveloperName is specified, performance can slow while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the muting permission set.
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
- **Description:** The muting permission set label for the aggregated, disabled permissions.

### Permissions&lt;PermissionName&gt;

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** One field for each permission. If `true`, the permission is disabled in the related permission set group. The number of fields varies depending on the permissions for the organization and license type.

To get a list of available permissions, use `describeSObjects()`.

## Usage

Use MutingPermissionSet to disable specified permissions within a permission set group.

