---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 507d5260627925332cae9cde3008625f233b4028cb28c734d61cf39f948fdc73
title: QUARTER
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/quarter.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/quarter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6b3b764213e2bac26b379bbd7397b5e4f3131a98828d2004b9f7e7da9eca6e2
products:
  - Data 360
---
# `QUARTER`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the quarter field from a timestamp. This function is equivalent to `EXTRACT(QUARTER FROM ...)`.

## Syntax

```sql
quarter(<timestamp>)
```

## Arguments

### Required

- `<timestamp>`: The timestamp to extract the quarter from.

## Returns

Returns the quarter as an `integer`.

## Examples

### Extract the Quarter from a Timestamp

Get the quarter of the year from a timestamp.

```sql
SELECT quarter(timestamp '2001-02-16 20:38:40') AS result;
```

Returns `1`.

## Related Documentation

- [EXTRACT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/extract.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
