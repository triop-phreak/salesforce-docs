---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d614b8f0ad8e3928dbce3e3fe02ecb97095b27c30735bd8373abbb24868d5de
title: CASE
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/conditional-func/case.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/case.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fd28169f7433556712033e3684373c8517592c6d040de899fbb9becd698a7b9
products:
  - Data 360
---

# `CASE`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

The `CASE` expression is a generic conditional expression, similar to if/else statements in other programming languages. Use a `CASE` expression wherever an expression is valid.

## Syntax

`CASE` has two variants.

```sql
CASE
    WHEN <condition> THEN <result>
    [WHEN ...]
    [ELSE <result>]
END

CASE <expression>
    WHEN <value> THEN <result>
    [WHEN ...]
    [ELSE <result>]
END
```

## Arguments

### Required

In the first variant:

- `<condition>`: An expression that returns a boolean result. The `<condition>` of each `WHEN` clause is evaluated in order until one returns true.

In the second variant:

- `<expression>`: An expression that's computed once and then compared to the `<value>` of each `WHEN` clause.
- `<value>`: A value to compare against `<expression>`.

In both variants:

- `<result>`: The value returned when the associated `WHEN` clause matches.

### Optional

- `ELSE <result>`: The value returned when no `WHEN` clause matches. If the `ELSE` clause is omitted and no clause matches, then the result is `NULL`.

## Returns

Returns the `<result>` of the first matching `WHEN` clause. If no clause matches, returns the `ELSE` result, or `NULL` if there's no `ELSE` clause.

In the first variant, if a condition returns true, the value of the `CASE` expression is the `<result>` that follows the condition, and the rest of the expression isn't processed. If the condition isn't true, the expression examines subsequent `WHEN` clauses in the same manner.

In the second variant, called a simple `CASE` expression, `<expression>` is computed and then compared to each `<value>` until an equal value is found.

## Considerations

- A `CASE` expression evaluates only the subexpressions that are required to determine the result. For example, this `CASE` expression is a potential way to avoid a division-by-zero failure:

  ```sql
  SELECT ... WHERE CASE WHEN x <> 0 THEN y/x > 1.5 ELSE false END;
  ```

- The data types of all `<result>` expressions must be convertible to a single output type.

- In a simple `CASE` expression, a `NULL` input never equals any `WHEN` value, so the expression returns the `ELSE` result, or `NULL` if there's no `ELSE` clause.

## Examples

These examples use this `test` table:

```sql
a
--
1
2
3
```

### Return a Result for Each Condition

Use the first variant to map each value to a label.

```sql
SELECT a,
    CASE
        WHEN a=1 THEN 'one'
        WHEN a=2 THEN 'two'
        ELSE 'other'
    END
FROM test;
```

Returns the result:

```sql
a | case
--+-------
1 | one
2 | two
3 | other
```

### Compare an Expression to Values

Use the simple `CASE` expression to write the previous example more concisely.

```sql
SELECT a,
    CASE a
        WHEN 1 THEN 'one'
        WHEN 2 THEN 'two'
        ELSE 'other'
    END
FROM test;
```

Returns the same result.

## Related Documentation

- [COALESCE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/coalesce.md)
- [NULLIF](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/nullif.md)
- [Conditional Expressions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/conditional-func.md)
