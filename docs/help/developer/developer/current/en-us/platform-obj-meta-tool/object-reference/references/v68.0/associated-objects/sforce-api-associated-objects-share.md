---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffeb7234d5aa09ef434b79edecb7350cdbaa31f0d84edcfd9759df2198939131
title: StandardObjectNameShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/associated-objects/sforce-api-associated-objects-share.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b97c08319b27a4c1ca287e852232d9308813f16f30fd7a5b83461f3adb278c6
products:
  - Salesforce Platform
---

# StandardObjectNameShare

*StandardObjectName*Share is the model for all share objects associated with standard objects. These objects represent a sharing entry on the standard object.

The object name is variable and uses *StandardObjectName*Share syntax. For example, AccountBrandShare is a sharing entry on an account brand. For specific version information, see the standard object documentation.

You can only create, edit, and delete sharing entries for standard objects whose `RowCause` field is set to `Manual`. Sharing entries for standard objects with different `RowCause` values are created as a result of your Salesforce org’s sharing configuration and are read-only. For some sharing mechanisms, such as sharing sets, sharing entries aren’t stored at all.

**note:** While Salesforce currently maintains read-only sharing entries for multiple sharing mechanisms, it’s possible that we’ll stop storing certain share records to improve performance. As a best practice, don’t create customizations that rely on the availability of these sharing entries. Any changes to sharing behavior will be communicated before they occur.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for AccountBrandShare, see the special access rules for AccountBrand.

## Fields

### AccessLevel

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The level of access allowed.
- **Possible values**:

  - `All` (owner)
  - `Edit` (read/write)
  - `Read` (read only)

### ParentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the parent record.

### RowCause

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Reason that the sharing entry exists.

### UserOrGroupId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the user or group that has been given access to the object.
