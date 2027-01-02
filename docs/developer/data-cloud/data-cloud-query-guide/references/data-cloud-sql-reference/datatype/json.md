---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83fe23b16764ddb59bd9e3873dace469655ffaf4ba62722b0a0e74087726f8d0
title: JSON Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/datatype/json.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/json.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ca844119fd3980d0c64e81fd13b251c54e625e51866fa17597381d28034d84e
products:
  - Data 360
---
# JSON Type

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API

The `json` type stores a JSON (JavaScript Object Notation) value, such as an object, array, string, number, boolean, or `null`. Use it to model semi-structured data in a single SQL value, for example nested attributes that don't map cleanly to columns.

## Creating JSON Values

You can create `json` values in these ways.

- By parsing a string with the `[json](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-func/json-func/json-constructor.md)` constructor or a cast (see [Parsing and Validation](#parsing-and-validation) below).
- By building values from SQL data with `[json_array](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-func/json-func/json-array.md)`, `[json_object](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-func/json-func/json-object.md)`, or `[json_scalar](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-func/json-func/json-scalar.md)`.

For a comprehensive overview of supported operations, see [JSON Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-func/json-func/json-funcs.md).

## Parsing and Validation

You can convert a string to `json` with the `json` constructor, or with a cast using `CAST`, `TRY_CAST`, or `::` (see [Type Conversions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-func/type-conversion.md) for the general cast syntax). All three forms validate that the string is a well-formed JSON document.

```sql
SELECT '{"a":1}'::json;
```

Returns `{"a":1}`.

```sql
SELECT CAST('{]' AS json);
```

Raises an error because the input isn't valid JSON.

```sql
SELECT TRY_CAST('{]' AS json);
```

Returns `NULL` instead of raising an error.

Validation follows the JSON standard.

- Numbers in scientific notation are accepted, for example `1e2`, `1E+2`, and `1e-2`. Malformed numbers such as `2.e+3`, `0.e1`, or `[1.]` are rejected.
- Control characters inside strings must be escaped. The DEL control character (`0x7F`) doesn't require escaping.



## Considerations

- When a `json` value is embedded into another JSON value by `[json_array](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-func/json-func/json-array.md)` or `[json_object](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-func/json-func/json-object.md)`, it's copied in directly rather than escaped as a string.



## Related Documentation

- [JSON Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-func/json-func/json-funcs.md) - Overview of all JSON construction functions.
- `[json](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-func/json-func/json-constructor.md)` - Parse a string into a JSON value.
- [Type Conversions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-func/type-conversion.md) - Type casting and coercion.
- [Data Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datatypes.md) - Overview of all Data 360 SQL types.

