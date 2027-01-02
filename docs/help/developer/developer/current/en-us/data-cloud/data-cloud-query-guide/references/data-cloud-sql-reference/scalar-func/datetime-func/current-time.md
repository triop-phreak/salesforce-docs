---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45b0a5149877fddf84f779e1d038d42dcd839c9089d3aae00df57971b8d183f7
title: CURRENT_TIME
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/current-time.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/current-time.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9223b32314ac3783be37d7f24c9e4d5232fe3ad7d3e29c81d2cfff21c3a6ce1
products:
  - Data 360
---
# `CURRENT_TIME`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the current time of day.

## Syntax

```sql
CURRENT_TIME[(<precision>)]
```

## Arguments

- `<precision>`: An optional integer that specifies the number of fractional digits retained in the seconds field.

## Returns

Returns the current time of day as a `time` value.

## Examples

### Get the Current Time

Return the current time of day.

```sql
SELECT CURRENT_TIME;
```

Returns a value such as `14:39:53.662522`.

## Related Documentation

- [CURRENT_DATE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/current-date.md)
- [CURRENT_TIMESTAMP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/current-timestamp.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
