---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e712065b6650127693ac926de50f2a73f3e870a6cd09ebf250040fd9bc1730c
title: GROUP BY Clause
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-groupby.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-groupby.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d23695472e9f61c572c76ddbaa1b4efe2c346279ab88579bce70bebceec478a2
products:
  - CRM Analytics
---

# GROUP BY Clause

The `GROUP BY` clause organizes the rows returned from a `SELECT` statement into groups. Within each group, you can apply an aggregate function, like `count()` or `sum()` to get the number of items or sum, respectively.

In this example, the `SELECT` query counts the number of rows for each category and groups the counts by category.

```nolang
SELECT Category, COUNT(*) AS "cnt"
FROM "Superstore"
GROUP BY Category;

```

| Category        | cnt   |
| --------------- | ----- |
| Furniture       | 2,121 |
| Office Supplies | 6,026 |
| Technology      | 1,847 |

You can also group by multiple columns. This query generates the group of cities that contain stores in each category. The count column shows how many stores there are in each city.

```nolang
SELECT Category, City, count(*) as cnt
FROM "Superstore"
GROUP BY Category, City
```

Here are the first ten results.

| Category  | City         | cnt |
| --------- | ------------ | --- |
| Furniture | Akron        | 2   |
|           | Alexandria   | 3   |
|           | Allen        | 1   |
|           | Allentown    | 1   |
|           | Amarillo     | 4   |
|           | Anaheim      | 8   |
|           | Andover      | 1   |
|           | Apopka       | 1   |
|           | Apple Valley | 2   |

**note:** Grouping by ordinal number is not supported. You can't refer to a results column or an expression created by input values by its index value. To shorten a lengthy expression in your query, use an alias. For example, this query throws an error.

```nolang
SELECT Category, City, count(*) as cnt
FROM "Superstore"
GROUP BY 1, 2
```
