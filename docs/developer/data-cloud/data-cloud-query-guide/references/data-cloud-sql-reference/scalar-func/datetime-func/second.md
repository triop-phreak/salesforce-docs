---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90ab6da368a6ff216093ef8558e83d57a0ad972dff126ea01226f69ad4cf9475
title: SECOND
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/second.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/second.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0771707d9ff44a826d3176fc5cbab9ab8722bb4bf16596fc664417d93837ecc8
products:
  - Data 360
---
# `SECOND`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the seconds field from a timestamp or interval. This function is equivalent to `EXTRACT(SECOND FROM ...)`.

## Syntax

```sql
second(<timestamp_or_interval>)
```

## Arguments

### Required

- `<timestamp_or_interval>`: For a timestamp, returns the seconds field, including fractional parts; for an interval, returns the seconds component.

## Returns

Returns the seconds as a `numeric`.

## Examples

### Extract the Seconds from a Timestamp

Get the seconds field, including fractional parts, from a timestamp.

```sql
SELECT second(timestamp '2001-02-16 20:38:40.500') AS result;
```

Returns `40.500`.

### Extract the Seconds from an Interval

Get the seconds component from an interval.

```sql
SELECT second(interval '21 seconds') AS result;
```

Returns `21.0`.

## Related Documentation

- [EXTRACT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/extract.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
