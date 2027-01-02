---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5459573691c2245792021c59e240b5dc5706a5e34ae1e00f61c290449d08668
title: TO_TIMESTAMP
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/to-timestamp.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/to-timestamp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e98e5e16d2e1b475f802fa27b31556890f0b1af18f799254448322c5ad2165c6
products:
  - Data 360
---

# `TO_TIMESTAMP`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Converts a Unix epoch, the number of seconds since 1970-01-01 00:00:00+00, to a timestamp.

## Syntax

```sql
to_timestamp(<double precision>)
```

## Arguments

### Required

- `<double precision>`: The number of seconds since 1970-01-01 00:00:00+00.

## Returns

Returns a `timestamp with time zone` value.

## Considerations

- To convert a timestamp back to an epoch value, use [`EXTRACT(EPOCH FROM ...)`](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/extract.md).
- This function converts a numeric epoch value to a timestamp. For the text-formatting form of `to_timestamp(text, text)`, which parses a formatted string into a timestamp, see [TO_TIMESTAMP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/formatting-func/to-timestamp-string.md) in the Formatting Functions section.

## Examples

### Convert an Epoch to a Timestamp

Convert a Unix epoch value to a timestamp with time zone.

```sql
SELECT to_timestamp(1284352323) AS result;
```

Returns `2010-09-13 04:32:03+00`.

## Related Documentation

- [EXTRACT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/extract.md)
- [TO_TIMESTAMP (Formatting Functions)](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/formatting-func/to-timestamp-string.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
