---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec5e19060b3c32cca6041135841d6300342473b69c85b72daf8c5c1610febf6c
title: FlowVariableView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-flowvariableview.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowvariableview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2cfeb6db9c0689399ff7b5a4c9266e81ad2c846570836d8d5a0c0d0142448f0c
products:
  - Salesforce Platform
---
# FlowVariableView

Represents a variable within the flow version.

## Version

Introduced in API version 46.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### ApiName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API name of the flow variable.

### DataType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The data type of the flow variable. Valid values are:

- `Apex`—This value is available in API version 46.0 and later.
- `Boolean`
- `Currency`
- `Date`
- `DateTime`—This value is available in API version 30.0 and later.
- `Number`
- `Multipicklist`—This value is available in API version 34.0 and later.
- `Picklist`—This value is available in API version 34.0 and later.
- `String`
- `sObject`

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Flow variable information, specified by the org’s admin.

### DurableId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The Id of the flow variable.

### FlowVersionViewId

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** The Id of the flow version.

This is a relationship field.

### IsCollection

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether or not the flow variable is a collection of values.

### IsInput

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicated whether or not the flow variable is available for input.

### IsOutput

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether or not the flow variable is available for output.

### ObjectType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** If the data type is sObject, this field indicates which object.

## Usage

Use this object to query information about flow variables. A query must be filtered by `FlowVersionViewId` to get results. Only variables with IsInput or IsOutput marked as true are visible.

