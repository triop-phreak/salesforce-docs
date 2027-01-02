---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84c94d3e547c1528c62a8285f08f116afe1851673c3e385de0c894e8256d0e3c
title: FormulaOperator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-formulaoperator.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-formulaoperator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83dec31ff9de2a6f457b86a1f0ae9d657aff2138a2b65b23ba0c113f4577bfe7
products:
  - Salesforce Platform
---

# FormulaOperator

Represents an operator used when building a formula, including examples and uses.

**note:** In API version 45.0 and later, only users with the “ViewSetup and Configuration” permission can access FormulaOperator.

## Version

Introduced in API version 39.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`

## Supported REST API Methods

`Query`

## Fields

### DurableId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier for the field. Always retrieve this value before using it, as the value isn’t guaranteed to stay the same from one release to the next. To simplify queries, use this field.

### Label

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The formula operator label that appears in the user interface.

### Name

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the formula operator.

### Value

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The value of the formula operator.

## Query Examples

To get all formula operators available in FormulaOperator:

```
req.setEndpoint('http://instance.salesforce.com/services/data/v68.0/tooling/query?q=SELECT+name,+label,+value+FROM+FormulaOperator );
req.setMethod('GET');
```

To get formula operators by ID:

```
req.setEndpoint('http://instance.salesforce.com/services/data/v68.0/tooling/query?q=SELECT+name,+label,+value+FROM+FormulaOperator+WHERE+durableId='PLUS' );
req.setMethod('GET');
```

