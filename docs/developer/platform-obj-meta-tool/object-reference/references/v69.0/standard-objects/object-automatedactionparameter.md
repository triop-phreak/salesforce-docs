---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9c649ea4573f6b0b7a37bc1fd6b25bfd33d893736fe07e2932389bbdacc624d
title: AutomatedActionParameter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-automatedactionparameter.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-automatedactionparameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88ee32d181e7f57da768ebf81b254adcc87640bc18bece6733f4dded7af6fe76
products:
  - Salesforce Platform
---

# AutomatedActionParameter

Represents the values or field references evaluated by the automated action.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AutomatedActionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the automated action.

This field is a relationship field.
- **Relationship name:** AutomatedAction
- **Relationship type:** masterdetail
- **Refers to:** [AutomatedAction](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-automatedaction.html)

### DataType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The data type of the value or field reference value.
- **Possible values:**
  - **Boolean** — Boolean
  - **Double** — Double
  - **Int** — Int
  - **None** — None
  - **String** — String
  - **ValueList** — ValueList

### ParameterName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the invocable action parameter the value maps to.

### ReferenceField

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The reference to the field that’s resolved at runtime. For example, LeadID. If `Value` has a value, this field is null.

### Value

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The value to be passed to the invocable action parameter at runtime. If `ReferenceField` has a value, this field is null.

