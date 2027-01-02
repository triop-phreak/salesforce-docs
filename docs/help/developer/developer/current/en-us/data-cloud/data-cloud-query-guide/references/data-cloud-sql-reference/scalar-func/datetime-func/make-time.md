---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ce04e0a479b2298f875df9874fb0d5f55c4bf41356d7cd305786751ed762639
title: MAKE_TIME
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/make-time.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/make-time.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4dbf08b4322f820d336873c5079b7a59bb874b72f253d85cd5aeb6627a7b6eea
products:
  - Data 360
---
# `MAKE_TIME`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API [Partial](#considerations) Data 360 Apps

Creates a time from hour, minute, and seconds fields.

## Syntax

```sql
make_time(<hour> int, <min> int, <sec> double precision)
```

## Arguments

### Required

- `<hour>`: The hour.
- `<min>`: The minute.
- `<sec>`: The seconds, including fractional seconds.

## Returns

Returns a `time` value.

## Considerations

- **Data 360 Apps:** `MAKE_TIME` supports `double precision` seconds arguments. `numeric` seconds arguments aren't supported.

## Examples

### Create a Time

Assemble a time from its parts.

```sql
SELECT make_time(8, 15, 23.5) AS result;
```

Returns `08:15:23.5`.

## Related Documentation

- [MAKE_DATE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/make-date.md)
- [MAKE_TIMESTAMP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/make-timestamp.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
