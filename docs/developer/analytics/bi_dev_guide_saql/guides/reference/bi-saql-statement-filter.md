---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5a0450eceb511710616ddafadb7fec169f8bb2a6744d98f9fdfcf745acd2562
title: filter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/reference/bi-saql-statement-filter.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ff82c8763b42fa2bedee441f619c657a11586e9d0b2d95577088c8cfa6a411c
products:
  - CRM Analytics
---

# filter

Selects rows from a dataset based on a filter predicate.

## Syntax

```nolang
result = filter rows by predicate;
```

## Usage

A predicate is a Boolean expression that uses comparison or logical operators. The predicate is evaluated for every row. If the predicate is `true`, the row is included in the result. Comparisons on dimensions are lexicographic, and comparisons on measures are numerical.

When a filter is applied to grouped data, the filter is applied to the rows in the group. If all member rows are filtered out, groups are eliminated. You can run a `filter` statement before or after `group` to filter out members of the groups.

**note:** With results binding, an error may occur if the results from a previous query exceed the values supported by SAQL. For example, if something like `filter q by dim1 in {{results(Query_1)}};` produces a filter tree with a depth greater than 10,000 values, SAQL will fail with an error.

## Example

The following example returns only rows where the origin is ORD, LAX, or LGA:

```nolang
a1 = filter a by origin in ["ORD", "LAX", "LGA"];
```

## Example

The following example returns only rows where the destination is LAX or the number of miles is greater than 1,500:

```nolang
y = filter x by dest == "LAX" || miles > 1500;
```

## Example

When `in` operates on an empty array in a `filter` operation, everything is filtered and the results are empty. The second statement filters everything and returns empty results:

```nolang
a = load "0Fbxx000000002qCAA/0Fcxx000000002WCAQ";
a = filter a by Year in [];
c = group a by ('Year', 'Name');
d = foreach c generate 'Name' as 'group::AName', 'Year' as 'group::Year', sum(accounts::Revenue) as 'sRev';
```

**See Also**

- [Comparison Operators](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-comparison.md)
- [Logical Operators](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-logical.md)
- [Statements](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statements.md)
- [Null Operators](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-null.md)
- [Use Group and Filter Pre-projection](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-performance-group-filter.md)
