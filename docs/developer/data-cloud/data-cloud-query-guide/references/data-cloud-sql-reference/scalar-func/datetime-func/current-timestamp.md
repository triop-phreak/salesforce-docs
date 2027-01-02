---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3a9b3f40298168aa25e064035d604a7df5d85117408688440412c350dc80b91
title: CURRENT_TIMESTAMP, GETDATE, and NOW
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/current-timestamp.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/current-timestamp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff05e9bcb5725f2e1c9ec770b13708a0eb70f912528d89fd28220c7d97e050d8
products:
  - Data 360
---

# `CURRENT_TIMESTAMP`, `GETDATE`, and `NOW`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the current date and time. `GETDATE` and `NOW` are aliases of `CURRENT_TIMESTAMP`.

## Syntax

```sql
CURRENT_TIMESTAMP[(<precision>)]
CURRENT_TIMESTAMP
GETDATE()
NOW()
```

## Arguments

- `<precision>`: An optional integer that specifies the number of fractional digits retained in the seconds field. This argument applies only to `CURRENT_TIMESTAMP`.

## Returns

Returns the current date and time as a `timestamptz` value.

## Considerations

- `CURRENT_TIMESTAMP` is equivalent to `NOW()` and `GETDATE()`.
- `GETDATE()` and `NOW()` require empty parentheses.

## Examples

### Get the Current Timestamp

Return the current date and time.

```sql
SELECT CURRENT_TIMESTAMP;
```

Returns a value such as `2001-12-23 14:39:53.662522-05`.

### Get the Current Timestamp with GETDATE

Return the current date and time with the `GETDATE` alias.

```sql
SELECT GETDATE();
```

### Get the Current Timestamp with NOW

Return the current date and time with the `NOW` alias.

```sql
SELECT NOW();
```

## Related Documentation

- [CURRENT_DATE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/current-date.md)
- [CURRENT_TIME](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/current-time.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
