---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3322090f97d2535132ae4df47cc0c4590cf897e28c24c6d5f5a7caba042711a6
title: OpportunitySplitType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-opportunitysplittype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitysplittype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3dbe9f933e0b605617cb2d58c3c4324fc8be996a9c5c8a59115fa8e5f8c0ff6c
products:
  - Salesforce Platform
---
# OpportunitySplitType

OpportunitySplitType provides unique labels and behavior for each split type.

There are two default split types: revenue splits, which must total 100%, and overlay splits, which can total any percentage.

## Version

Introduced in API version 28.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`, `update()`

## Fields

### Description

- **Type:** textarea
- **Properties:** Filter, Group, Sort, Update
- **Description:** Describes the purpose of the split type, providing context to future developers.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort, Update
- **Description:** Required. The unique name of the object in the API. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Description:** Enables or disables the split type.

### IsTotalValidated

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** If `true`, the split must total 100%. If `false`, the split can total any percentage.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Indicates language of split labels in the user interface.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort, Update
- **Description:** The user-interface label for the split type.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

This field can’t be accessed unless the logged-in user has the Customize Application permission.

### SplitDataStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the status of the split type.

### SplitEntity

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The containing record type, such as an opportunity.

### SplitField

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Indicates which currency field of the opportunity object is split.

