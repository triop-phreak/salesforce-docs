---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c87507420d070ce0da90c1b3e6f1b99187e0948fc8aaa3235a5adef83e58ebac
title: StandardObjectNameHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/associated-objects/sforce-api-associated-objects-history.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84e962f961880ec0621a540ae78645955fb337d4a2ccdcd2ab3ab5e5dd2b53e7
products:
  - Salesforce Platform
---

# StandardObjectNameHistory

*StandardObjectName*History is the model for all history objects associated with standard objects. These objects represent the history of changes to the values in the fields of a standard object.

The object name is variable and uses *StandardObjectName*History syntax. For example, AccountHistory represents the history of changes to the values of an account record’s fields. We list the available associated history objects at the end of this topic. For specific version information, see the documentation for the standard object.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

You can also enable `delete()` in API version 42.0 and later. See [Enable delete of Field History and Field History Archive](https://help.salesforce.com/articleView?id=000321814&type=1&mode=1).

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for AccountHistory, see the special access rules for Account.

## Fields

### *StandardObjectName*Id

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: ID of the standard object.

### DataType

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Data type of the field that was changed.

### Field

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: Name of the field that was changed.

### NewValue

- **Type**: anyType
- **Properties**: Nillable, Sort
- **Description**: New value of the field that was changed.

### OldValue

- **Type**: anyType
- **Properties**: Nillable, Sort
- **Description**: Old value of the field that was changed.
