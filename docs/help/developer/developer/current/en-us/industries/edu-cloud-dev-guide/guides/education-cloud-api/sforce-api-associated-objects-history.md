---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 713e1a982f83351d3ee0cadf247506e30ff0acb6099918e4196425b4de81b359
title: StandardObjectNameHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-associated-objects-history.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5316605d46badc094d1d003b6b162a249a14aaf72071955b9dd951e6cf1d6fb
products:
  - Education
---

# *StandardObjectName*History

*StandardObjectName*History is the model for all history objects associated with standard objects. These objects represent the history of changes to the values in the fields of a standard object.

The object name is variable and uses *StandardObjectName*History syntax. For example, AccountHistory represents the history of changes to the values of an account record’s fields. We list the available associated history objects at the end of this topic. For specific version information, see the documentation for the standard object.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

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
