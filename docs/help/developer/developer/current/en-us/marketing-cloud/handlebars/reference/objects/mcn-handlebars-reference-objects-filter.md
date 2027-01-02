---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5433d57ea5a1f642bd08fbf34b895dca49931b7a78e1fe5fda57b761403aa2c2
title: "Handlebars Helper Function: filter"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/objects/mcn-handlebars-reference-objects-filter.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-objects-references/mcn-handlebars-reference-objects-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96d11a4460163093ef1f8bba7cd49608197a971c26049ce1347a577cd158dee7
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: filter

Filters a list of objects based on a field, comparison operator, and target value. The function supports string, number, and date comparisons.

## Syntax

```handlebars
{{filter list fieldName comparisonOperator targetValue filterAs}}
```

## Parameters

| Parameter            | Type   | Description                                                                           |
| -------------------- | ------ | ------------------------------------------------------------------------------------- |
| `list`               | Array  | Required. The list of objects to filter.                                              |
| `fieldName`          | String | Required. The field to filter on.                                                     |
| `comparisonOperator` | String | Required. The comparison operator. See [Comparison Operators](#comparison-operators). |
| `targetValue`        | Any    | Required. The value to compare against.                                               |
| `filterAs`           | String | Required. The type to filter as. Valid values: `"string"`, `"number"`, `"date"`.      |

## Comparison Operators

The `comparisonOperator` parameter supports the operators listed in this table for numeric and date comparisons.

| Symbolic Operator | Verbose Operator      |
| ----------------- | --------------------- |
| `>`               | `GREATER_THAN`        |
| `<`               | `LESS_THAN`           |
| `==`              | `EQUALS`              |
| `!=`              | `NOT_EQUALS`          |
| `>=`              | `GREATER_THAN_EQUALS` |
| `<=`              | `LESS_THAN_EQUALS`    |

For string comparisons, the `comparisonOperator` parameter supports these operators:

- `CONTAINS`
- `IS_NULL`
- `IS_NOT_NULL`

## Return Value

The function returns a new list containing only the objects that match the filter criteria. If no objects match, it returns an empty list. If a parameter is missing or invalid, the function throws an exception.

## Usage Examples

These examples show how to use the `filter` function to filter this example array.

```json
[
  { "name": "John Doe", "age": 25 },
  { "name": "Jane Doe", "age": 42 },
  { "name": "Edna Example", "age": 64 }
]
```

### Numeric Comparison

This example filters the array to include only objects where the `age` field is greater than 25.

```handlebars
{{filter myList "age" ">" 25 "number"}}
```

The function returns `[{"name": "Jane Doe", "age": 42}, {"name": "Edna Example", "age": 64}]`.

### String Comparison

This example filters the array to include only objects where the `name` field contains the string "Doe".

```handlebars
{{filter myList "name" "CONTAINS" "Doe" "string"}}
```

The function returns `[{"name": "John Doe", "age": 25}, {"name": "Jane Doe", "age": 42}]`.

## Availability

This helper became available in Winter ’26.
