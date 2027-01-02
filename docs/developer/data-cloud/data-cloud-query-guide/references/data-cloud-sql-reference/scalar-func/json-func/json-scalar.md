---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85e64fd5e71c8ec66ecffba632988f9b7e0fbcf22b2e210e215200d8b674295d
title: JSON_SCALAR
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/json-func/json-scalar.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/json-scalar.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 238448f31424847b3a25e2ccc64bfa56b43457b3180f8bafdc4af0463613ba96
products:
  - Data 360
---
# `JSON_SCALAR`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ❌ Data 360 Apps

Converts a value to its [JSON](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/json.md) representation.

## Syntax

```sql
json_scalar(<value>)
```

## Arguments

### Required

- `<value>`: The value to convert. Can be a number, Boolean, string, date/time value, `json` value, SQL array, or row.

## Returns

Returns a `json` value.

- Numbers, Booleans, and `json` values are represented directly.
- Any other scalar uses its text representation, escaped as needed to form a valid JSON string.
- SQL arrays become JSON arrays, converted recursively.
- Rows become JSON objects.
- A `NULL` input returns SQL `NULL`, not the JSON literal `null`.
- Values already typed as `json` are forwarded unchanged.

## Considerations

- The conversion is similar to a text cast, but uses a slightly different format for dates and timestamps. Dates use the form `2022-01-01`, timestamps use `2022-01-01T01:02:03.005`, and timestamps with time zone include the offset, for example `2022-01-01T01:02:03.005+00:00`.
- Special floating-point values are represented as JSON strings: `"NaN"`, `"Infinity"`, and `"-Infinity"`. The values `0` and `-0` are distinguished.
- `bigint` and `numeric` values are printed in full, even when they aren't exactly representable as JavaScript numbers.
- Some types can't be converted, such as `bytes`.

## Examples

### Convert Scalar Values

Numbers and Booleans are represented directly, while strings are escaped into JSON strings.

```sql
SELECT
  json_scalar(-1::int) AS number,
  json_scalar(true) AS boolean,
  json_scalar('{"a":1}'::text) AS string;
```

Returns `-1`, `true`, and `"{\"a\":1}"`.

### Preserve Embedded JSON

A `json`-typed value is preserved as JSON rather than escaped.

```sql
SELECT json_scalar('{"a":1}'::json) AS result;
```

Returns `{"a":1}`.

### Convert Date and Time Values

Date and time values use the JSON-friendly format.

```sql
SELECT
  json_scalar('2022-01-01'::date) AS date_value,
  json_scalar('2022-01-01 01:02:03.005'::timestamp) AS timestamp_value;
```

Returns `"2022-01-01"` and `"2022-01-01T01:02:03.005"`.

### Convert Arrays and Rows

SQL arrays become JSON arrays, and rows become JSON objects.

```sql
SELECT
  json_scalar('[-1, 1]'::int[]) AS array_value,
  json_scalar(ROW(42 AS a, 'text' AS b, true AS c)) AS row_value;
```

Returns `[-1,1]` and `{"a":42,"b":"text","c":true}`.

### NULL Input

A `NULL` input returns SQL `NULL`, not the JSON literal `null`.

```sql
SELECT json_scalar(NULL::int) IS NULL AS is_null;
```

Returns `true`.

## Related Documentation

- [JSON Type](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/json.md)
- `[JSON_ARRAY](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/json-array.md)` - Build a JSON array from a list of values.
- `[JSON_OBJECT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/json-object.md)` - Build a JSON object from key-value pairs.
- `[json](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/json-constructor.md)` - Parse a string into a JSON value.
