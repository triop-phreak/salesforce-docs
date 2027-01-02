---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10fd7f7fda05e50ff6d48a3cb1022ad19bdbd9eb39675fce830a61b45e47c55e
title: CURRENT_DATE
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/current-date.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/current-date.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 573985cc9863c7a0fbf9efa28d6d2752844dc10227af98a34192961bd8873fe6
products:
  - Data 360
---
# `CURRENT_DATE`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the current date.

## Syntax

```sql
CURRENT_DATE
```

## Returns

Returns the current date as a `date` value.

## Considerations

- Both `CURRENT_DATE` and `CURRENT_DATE()` are accepted and return the same value.

## Examples

### Get the Current Date

Return the current date.

```sql
SELECT CURRENT_DATE;
```

Returns a value such as `2001-12-23`.

### Get the Current Date with Parentheses

Return the current date using the accepted empty-parentheses form. It returns the same value as `CURRENT_DATE`.

```sql
SELECT CURRENT_DATE();
```

Returns the current date.

## Related Documentation

- [CURRENT_TIME](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/current-time.md)
- [CURRENT_TIMESTAMP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/current-timestamp.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
