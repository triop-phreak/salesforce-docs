---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ff5d9bf08ca6f742fcdc04e4e74aa26603365bf6d93787b4bd4b05bb951cbf6
title: Data Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/datatype/datatypes.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datatypes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8bdca30b846e3ec065e53feb9629ff3156f7c61f01b7b58c652bf73209e14bb
products:
  - Data 360
---
# Data Types

The Data 360 SQL type system includes two groups of types.

- Atomic types that describe single values
- Composite types that describe collections of values

## Atomic Types

Atomic types are basic data types. This table lists all available atomic types.

| Name                              | Aliases              | Description                                           |
| :-------------------------------- | :------------------- | :---------------------------------------------------- |
| `BIGINT`                          | `INT8`               | Signed eight-byte integer                             |
| `BOOLEAN`                         | `BOOL`               | Boolean value with ternary logic (true/false/unknown) |
| `BYTES`                           |                      | Binary data (“byte array”)                            |
| `CHARACTER [ (n) ]`               | `CHAR [ (n) ]`       | Fixed-length character string                         |
| `CHARACTER VARYING (n)`           | `VARCHAR (n)`        | Variable-length character string with limit           |
| `DATE`                            |                      | Calendar date (year, month, day)                      |
| `REAL`                            | `FLOAT4`             | Single-precision floating-point number (4 bytes)      |
| `DOUBLE PRECISION`                | `FLOAT`, `FLOAT8`    | Double-precision floating-point number (8 bytes)      |
| `INTEGER`                         | `INT`, `INT4`        | Signed four-byte integer                              |
| `INTERVAL`                        |                      | Time span, not supported in Tableau                   |
| `NUMERIC [ (p, s) ]`              | `DECIMAL [ (p, s) ]` | Exact numeric of selectable precision                 |
| `SMALLINT`                        | `INT2`               | Signed two-byte integer                               |
| `TEXT`                            |                      | Variable-length character string                      |
| `TIME [ WITHOUT TIME ZONE ]`      |                      | Time of day (no time zone)                            |
| `TIMESTAMP [ WITHOUT TIME ZONE ]` |                      | Date and time (no time zone)                          |
| `TIMESTAMP WITH TIME ZONE`        | `TIMESTAMPTZ`        | Date and time, including time zone                    |

For details, see [Boolean Type](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/boolean.md), [String Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/string.md),
[Numeric Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/numeric.md), [Date/Time Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime.md), and
[Binary Data Type](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/binary.md).

**note:** Persisting `NUMERIC` values into `.hyper` files with a precision greater than 18 by using Tableau Hyper API requires at least database version 3\.

Persisting 32-bit floating point values into `.hyper` files by using Tableau Hyper API requires at least database version 4\.

## Composite Types

Composite types are collections of multiple data items in a single SQL value. You can use them for dedicated schema denormalization, which is useful for specific domains, such as machine learning applications. Data 360 SQL supports the array and JSON composite types.

### Array

An array is an ordered sequence of values. Arrays in Data 360 SQL are strongly typed and can be built from all supported atomic types. For more details, see [Array Type](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/array.md).

### JSON

A JSON value holds a semi-structured JSON document, such as an object or array. For more details, see [JSON Type](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/json.md).
