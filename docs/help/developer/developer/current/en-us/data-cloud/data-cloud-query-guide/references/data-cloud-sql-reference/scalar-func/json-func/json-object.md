---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9f1fa46325ab4b868b648a2b4f106638e4422e63fa2aff9c6d5229dee3bb0e9
title: JSON_OBJECT
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/json-func/json-object.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/json-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e5381e44eecb24f53c116964da1c1bde3bef0b3f46c28531284d317003b0942
products:
  - Data 360
---
# `JSON_OBJECT`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ❌ Data 360 Apps

Builds a [JSON](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/json.md) object from a list of key-value pairs.

## Syntax

```sql
json_object([<key>: <value> [FORMAT JSON] [, ...]] [{NULL | ABSENT} ON NULL] [WITHOUT UNIQUE KEYS])
```

## Arguments

### Required

- `<key>`: The key for the pair. Keys are implicitly cast to strings and can't be `NULL`.
- `<value>`: The value for the pair. Values can be literals, column references, expressions, SQL arrays, or `json`-typed values.

### Optional

- `FORMAT JSON`: Applied to a string value, treats the string as a pre-formatted JSON document and embeds it without escaping. Invalid JSON raises an error.
- `NULL ON NULL` / `ABSENT ON NULL`: Controls how `NULL` values are handled. `NULL ON NULL` (the default) includes keys whose value is `NULL` as JSON `null`. `ABSENT ON NULL` omits those keys.

## Returns

Returns a `json` object. Keys are converted to JSON strings. String values are escaped and become JSON strings, while `json`-typed values and values marked with `FORMAT JSON` are embedded directly.

## Considerations

- Keys are implicitly cast to strings. Timestamp keys use the XSD format, for example `2022-01-01T01:02:03.005`.
- A key can't be `NULL`, an array, or a `json`-typed value.
- An entry whose value is `NULL` is included by default, with the value rendered as JSON `null`. Use `ABSENT ON NULL` to omit these entries.
- Duplicate keys are accepted by default. The `WITH UNIQUE KEYS` option isn't supported.
- With `FORMAT JSON`, invalid JSON is rejected with an `invalid JSON document` error.
- The `RETURNING` clause from the SQL-standard isn't supported.

## Examples

### Build a Simple Object

Combine key-value pairs of different types into a JSON object.

```sql
SELECT json_object('a': 1, 'b': true, 'c': 'my"string') AS result;
```

Returns `{"a":1,"b":true,"c":"my\"string"}`.

### Non-String Keys

Keys are implicitly cast to strings.

```sql
SELECT json_object(1: 1) AS result;
```

Returns `{"1":1}`.

### Control NULL Handling

By default, keys with `NULL` values are included. Use `ABSENT ON NULL` to omit them.

```sql
SELECT
  json_object('a': null::int, 'b': 1) AS default_behavior,
  json_object('a': null::int, 'b': 1 ABSENT ON NULL) AS drop_nulls;
```

Returns `{"a":null,"b":1}` and `{"b":1}`.

### Embed Pre-Formatted JSON

Use `FORMAT JSON` or a `::json` cast to treat a string value as raw JSON instead of escaping it.

```sql
SELECT
  json_object('a': '{"a": 1}', 'x': 1) AS escaped,
  json_object('a': '{"a": 1}' FORMAT JSON, 'x': 1) AS embedded1,
  json_object('a': '{"a": 1}'::json, 'x': 1) AS embedded2;
```

Returns `{"a":"{\"a\": 1}","x":1}` and `{"a":{"a": 1},"x":1}`.

## Related Documentation

- [JSON Type](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/json.md)
- `[JSON_ARRAY](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/json-array.md)` - Build a JSON array from a list of values.
- `[JSON_SCALAR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/json-scalar.md)` - Convert a scalar value to JSON.
- `[json](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/json-constructor.md)` - Parse a string into a JSON value.
