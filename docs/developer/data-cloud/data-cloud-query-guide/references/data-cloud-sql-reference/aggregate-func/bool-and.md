---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b548b62d9d771e1978d7f3b3b7a13c4e9ff30d9e9afe4ee81505aa655755434f
title: BOOL_AND / EVERY
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/aggregate-func/bool-and.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/bool-and.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4caa6481d48232b19895f68e40bb233b7555e29f9094eba0c54e4bb2a29ac578
products:
  - Data 360
---

# `BOOL_AND` / `EVERY`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns true if all input values are true; otherwise returns false. `EVERY` is a synonym for `BOOL_AND`.

## Syntax

```sql
bool_and(<expression>)
every(<expression>)
```

## Arguments

### Required

- `<expression>`: An expression of type `boolean`.

## Returns

Returns a `boolean` value. Returns NULL if no rows are selected.

## Considerations

- NULL values are ignored in the calculation.

## Examples

### Check All True

Check if all orders are shipped.

```sql
SELECT bool_and(is_shipped) AS all_shipped
FROM orders
WHERE order_date = '2024-01-15';
```

### Validate by Group

Check conditions for each group.

```sql
SELECT department, bool_and(is_active) AS all_active
FROM employees
GROUP BY department;
```

## Related Documentation

- [BOOL_OR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/bool-or.md)
- [Aggregate Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate.md)
