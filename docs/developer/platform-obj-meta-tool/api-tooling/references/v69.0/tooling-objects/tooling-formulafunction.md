---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 587e283521fc73f26026d035e1abcff3ea1e0e4e24bf52d7b1180f852cf35861
title: FormulaFunction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-formulafunction.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-formulafunction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bf52658f0bd423a9a4dffaf9b01da8c6e7a992f096a2e9d0ff44c8f100aa55b
products:
  - Salesforce Platform
---

# FormulaFunction

Represents a function used when building a formula, including examples and uses.

## Version

Introduced in API version 39.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`

## Supported REST API Methods

`Query`

## Special Access Rules
- In API version 45.0 and later, only users with the ViewSetup and Configuration permission can access FormulaFunction or FormulaFunctionCategory.

## Fields

### CategoryId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the FormulaFunctionCategory.

### Description

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Description of the formula function.

### DurableId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier for the field. Always retrieve this value before using it, as the value isn’t guaranteed to stay the same from one release to the next. To simplify queries, use this field.

### ExampleString

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Describes the function and what arguments you can use with it.

### Label

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Label of the FormulaFunctionCategory that appears in the user interface.

### Name

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Name of the FormulaFunctionCategory.

## FormulaFunctionCategory

| Field Name | Details |
| --- | --- |
| `DurableId` | - **Type**: string - **Properties**: Filter, Group, Nillable, Sort - **Description**: Unique identifier for the field. Always retrieve this value before using it, as the value isn’t guaranteed to stay the same from one release to the next. To simplify queries, use this field. |
| `Functions` | - **Type**: [QueryResult](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-queryresult.md) - **Properties**: Filter, Group, Nillable, Sort - **Description**: A list of functions that belong to the FormulaFunctionCategory. |
| `Label` | - **Type**: string - **Properties**: Filter, Group, Nillable, Sort - **Description**: Label of the FormulaFunctionCategory that appears in the user interface. |
| `Name` | - **Type**: string - **Properties**: Filter, Group, Nillable, Sort - **Description**: Name of the FormulaFunctionCategory. |

## Query Examples

To get all the functions in FormulaFunction using REST:

```
req.setEndpoint('http://instance.salesforce.com/services/data/v68.0/tooling/query?q=SELECT+label+FROM+FormulaFunction );
req.setMethod('GET');
```

To get the DurableID of a function category using SOQL:

```
SELECT DurableID FROM FormulaFunctionCategory
```

To get all the categories and their functions using SOQL:

```
SELECT Name, Label, (SELECT Name, Label, Description, ExampleString FROM Functions) FROM FormulaFunctionCategory
```

