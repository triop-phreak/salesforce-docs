---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a00f8e700d4c1c962a0d3da8736f21095572008c3064b9862aa399b21b5ac1bc
title: FormulaOperator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-formulaoperator.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-formulaoperator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5dc46770439b67fc2c6a30fb56d022fd8320eff3796943d3d55b96dc756f9cda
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

