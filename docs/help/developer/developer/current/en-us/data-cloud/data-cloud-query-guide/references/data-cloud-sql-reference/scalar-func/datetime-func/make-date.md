---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ce83e6f1830062de4f80d643d703f7a41bbcd8dd07eef722d9600d4a9f31cab
title: MAKE_DATE
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/make-date.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/make-date.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d01708aba48cb7b4bbaf51137809c6f72437ff000a5328123df90a88d6a34c6
products:
  - Data 360
---
# `MAKE_DATE`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Creates a date from year, month, and day fields.

## Syntax

```sql
make_date(<year> int, <month> int, <day> int)
```

## Arguments

### Required

- `<year>`: The year.
- `<month>`: The month.
- `<day>`: The day of the month.

## Returns

Returns a `date` value.

## Examples

### Create a Date

Assemble a date from its parts.

```sql
SELECT make_date(2013, 7, 15) AS result;
```

Returns `2013-07-15`.

## Related Documentation

- [MAKE_TIME](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/make-time.md)
- [MAKE_TIMESTAMP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/make-timestamp.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
