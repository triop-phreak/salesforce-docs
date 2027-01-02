---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 083b3d91e6af5dd590027f255aedc11de0ef7be6476a094799c2c0f3b3feb084
title: SYSDATE
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/sysdate.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/sysdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 997ec6ceb0cc043d67ffac058f571aa5ad5cc52773c79c3517c9ae7ca9f9954a
products:
  - Data 360
---
# `SYSDATE`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API

Returns the current timestamp without time zone.

## Syntax

```sql
sysdate()
```

## Arguments

No arguments.

## Returns

Returns the current timestamp as `timestamp` (Snowflake `TIMESTAMP_NTZ`).

## Considerations

- Requires no arguments.

## Examples

### Get current timestamp

Return the current timestamp without time zone.

```sql
SELECT sysdate();
```

Returns the current timestamp without time zone.

## Related Documentation

- [CURRENT_TIMESTAMP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/current-timestamp.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
