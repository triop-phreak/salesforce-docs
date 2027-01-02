---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83307d206f060a852ff636701f78a3f94b00392a023ef224775037c09c663b8c
title: Array Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/datatype/array.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/array.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 287b11f97c168add8e68b8d2d3f088240f16524aa9fae61a45d2f73d4109d36d
products:
  - Data 360
---
# Array Type

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API

An array is a sequential collection of elements in a single SQL value. Arrays can model dependent information with an inherent ordering in a single row. For example, time series data from longitudinal studies or embedding vectors from machine learning models.

Array type syntax:

```sql
array(<atomic type> [not null])
```

The optional `not null` specifier indicates if array elements can be `null`. For example, `array(integer not null)` represents a range of non-null integer elements.

All array types have these properties.

- Arrays have variable length. Within a column, arrays aren’t required to have the same number of elements.
- Arrays are one-dimensional.

For a comprehensive overview of supported operations on arrays, see [Array Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-func/array-func/arrays.md).

## Creating Arrays

You can create arrays in two ways.

- By using the [Array Constructor](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-func/array-func/array-constructor.md) syntax.

- By casting a string literal to an array with `::array(<type>)`.

```sql
select '[1,2,3]'::array(integer);

select '[one,two,three]'::array(text);
```

An array string literal consists of a comma-separated list of element literals surrounded by square brackets `[...]`. The element literal syntax is identical to that of the respective atomic type.

For string array types, any upper or lower case variant of the element literal `null` is parsed as a `null` value. To specify the string `"null"`, escape the element literal by using double quotes. For example:

```sql
select '[null, "null"]'::array(text)
```

Returns: `[NULL,"null"]` — a null element, followed by the string `'null'`.

When returning an array of text types, every non-null element is quoted.

See [Type Conversions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-func/type-conversion.md) for `CAST`, `TRY_CAST`, and `::`.

## Element Types and Nullability

Arrays are strongly typed and use the array’s element type for all elements in the array. The element type is a defining part of the array’s overall type, meaning that `array(integer)` is a different type than `array(boolean)` or `array(text)`. You can build an array from any [atomic type](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datatypes.md#atomic-types) supported by Data 360 SQL.

Part of an array’s element type is the element’s nullability. For example, `array(smallint)` is different from `array(smallint not null)`.

These four options represent different array types.

| Type                               | Array nullable? | Elements nullable? | Possible values                     |
| :--------------------------------- | :-------------- | :----------------- | :---------------------------------- |
| `array(integer)`                   | yes             | yes                | `[]`,`[1,2,3]`,`[1,2,null]`, `null` |
| `array(integer not null)`          | yes             | no                 | `[]`,`[1,2,3]`,`null`               |
| `array(integer) not null`          | no              | yes                | `[]`,`[1,2,3]`,`[1,2,null]`         |
| `array(integer not null) not null` | no              | no                 | `[]`,`[1,2,3]`                      |

The inner nullability of an array type can be changed by casting, using the conventional [cast syntax](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-func/type-conversion.md).

Nullable to non-nullable:

```sql
select ('[1,2,3]'::array(integer))::array(integer not null)
```

Non-nullable to nullable:

```sql
select ('[1,2,3]'::array(integer not null))::array(integer)
```

A cast from a non-nullable element type to its nullable counterpart always succeeds. The reverse direction succeeds if the array doesn’t contain `null` elements. Casts across element types aren’t supported. The only exception is casts from array to string types.

Non-nullable element types use less memory and turn on optimizations for certain array operations. Use the most “restrictive” element type possible based on the use case at hand.  

## Limitations

Arrays have these limitations.

- The size of an array is limited to 4GB.
- Arrays can’t be nested.
- Arrays can’t be used as column types in non-temporary tables.

**note:** See the restrictions regarding array support in [external formats](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/external/external-formats.md).
