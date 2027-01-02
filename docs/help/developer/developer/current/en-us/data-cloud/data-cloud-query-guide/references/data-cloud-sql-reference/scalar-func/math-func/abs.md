---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a224970d9a5b2c12e85c66b35e4bfaca515700629e3988073aa171234414bdd
title: ABS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/abs.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/abs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85653e2a518c9ce2eb98d404dcfa11e048d9226591c022ce1b669271363f4e4d
products:
  - Data 360
---
# `ABS`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the absolute value of a number.

## Syntax

```sql
abs(<x>)
```

## Arguments

### Required

- `<x>`: The numeric value to evaluate.

## Returns

Returns the absolute value by using the same data type as the input.

## Examples

### Get an Absolute Value

Return the magnitude of a negative number.

```sql
SELECT abs(-17.4) AS result;
```

Returns `17.4`.

## Related Documentation

- [Numeric Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/numeric.md)
- [Mathematical Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.md)
