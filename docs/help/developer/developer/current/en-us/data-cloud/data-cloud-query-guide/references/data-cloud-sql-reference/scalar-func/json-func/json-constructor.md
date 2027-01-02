---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b866b90dd93edff22b3a8fc19f41a724c16e622ed26689ff972dd6e97e9b81df
title: JSON
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/json-func/json-constructor.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/json-constructor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 252338f2475bdc01f096ecd97ab37c0d4f8435f0d9c8126526415457aa92179f
products:
  - Data 360
---
# `JSON`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ❌ Data 360 Apps

Parses a string and interprets it as a [JSON](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/json.md) value, validating that the string is well-formed JSON.

## Syntax

```sql
json(<string> [FORMAT JSON])
```

## Alternative Cast Syntax

You can also parse a string into JSON with a [cast](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/type-conversion.md).

```sql
<string>::json
CAST(<string> AS json)
TRY_CAST(<string> AS json)
```

## Arguments

### Required

- `<string>`: The string to parse as JSON. The string must be a valid JSON document.

### Optional

- `FORMAT JSON`: Accepted for SQL-standard compatibility. It has no effect on the result.

## Returns

Returns a `json` value. Use the result to embed pre-formatted JSON into `json_array` or `json_object`, or wherever a `json` value is expected.

## Considerations

- The input string is validated as JSON. Invalid input is rejected with an `invalid JSON document` error.
- The cast forms `<string>::json` and `CAST(<string> AS json)` perform the same validation as the `json` constructor.
- Use `TRY_CAST(<string> AS json)` if you want to suppress validation errors.
- The `WITH UNIQUE KEYS` option from the SQL-standard, which would reject objects with duplicate keys, isn't supported.
- Parsing preserves the document's textual content, including insignificant whitespace.

## Examples

### Parse a JSON String

Interpret a string as a JSON value.

```sql
SELECT json('{"a":1}') AS result;
```

Returns `{"a":1}`.

### Parse with a Cast

A cast from a string performs the same validation.

```sql
SELECT '[]'::json AS result;
```

Returns `[]`.

### Embed Pre-Formatted JSON

Use the constructor to embed an existing document without escaping it.

```sql
SELECT json_object('a': 1, 'b': json('{"nested":true}')) AS result;
```

Returns `{"a":1,"b":{"nested":true}}`.

### Invalid JSON Is Rejected

Malformed input raises an error.

```sql
SELECT json('{"a": invalid}');
```

Raises an `invalid JSON document` error.

## Related Documentation

- [JSON Type](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/json.md)
- `[JSON_ARRAY](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/json-array.md)` - Build a JSON array from a list of values.
- `[JSON_OBJECT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/json-object.md)` - Build a JSON object from key-value pairs.
- `[JSON_SCALAR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/json-scalar.md)` - Convert a scalar value to JSON.
- [Type Conversions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/type-conversion.md) - Type casting and coercion.
