---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db19b3d7b5761f102e64e0e654ba83deaee4ec4959168238758061fde6cfcc7b
title: MAKE_TIMESTAMP
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/make-timestamp.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/make-timestamp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b34ed9ec2c30f969d2a9da24d71276825e490ba73368c051dac99201c027f502
products:
  - Data 360
---
# `MAKE_TIMESTAMP`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API [Partial](#considerations) Data 360 Apps

Creates a timestamp from year, month, day, hour, minute, and seconds fields.

## Syntax

```sql
make_timestamp(<year> int, <month> int, <day> int, <hour> int, <min> int, <sec> double precision)
```

## Arguments

### Required

- `<year>`: The year.
- `<month>`: The month.
- `<day>`: The day of the month.
- `<hour>`: The hour.
- `<min>`: The minute.
- `<sec>`: The seconds, including fractional seconds.

## Returns

Returns a `timestamp` value.

## Considerations

- **Data 360 Apps:** `MAKE_TIMESTAMP` supports floating-point seconds arguments. `numeric` seconds arguments aren't supported.

## Examples

### Create a Timestamp

Assemble a timestamp from its parts.

```sql
SELECT make_timestamp(2013, 7, 15, 8, 15, 23.5) AS result;
```

Returns `2013-07-15 08:15:23.5`.

## Related Documentation

- [MAKE_DATE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/make-date.md)
- [MAKE_TIME](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/make-time.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
