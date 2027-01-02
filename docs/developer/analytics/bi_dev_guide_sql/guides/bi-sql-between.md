---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3426999293c2d26c09bfc34257fb4b3f2a991d5af293f279c0e3535949211506
title: BETWEEN Operator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-between.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-between.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 797b5689bca63c83475797675be5038c80f58a1342317b14dca015fe22920d17
products:
  - CRM Analytics
---

# BETWEEN Operator

Use `BETWEEN` to check whether values fall within a given range. `BETWEEN` accepts numeric, string, and date data types, and can be used with aggregate, window, and math functions.

`BETWEEN` takes this syntax.

```nolang
<EXPR> BETWEEN (SYMMETRIC | ASYMMETRIC) <LOWER_BOUND> AND <UPPER_BOUND>
```

## Numeric Example

This example filters results on flights whose prices are between $300 and $600.

```nolang
SELECT price, origin, dest
FROM FlightsData
WHERE price BETWEEN 300 and 600
ORDER BY price ASC

```

| Dest | Origin | Price |
| ---- | ------ | ----- |
| PHX  | LAX    | 300   |
| LAX  | PHX    | 400   |
| PHX  | LAX    | 400   |
| LAX  | PHX    | 500   |
| LAX  | SFO    | 550   |
| LAX  | OAK    | 560   |
| SFO  | LAX    | 600   |
| OAK  | LAX    | 600   |
| LAX  | PHX    | 600   |

## Aggregate and Window Functions Example

This example checks whether the sum of profits for each account is less than 5% of the total sum of profits for all accounts. It returns the account name, account ID, and `IsLowPercent`, a boolean value that is `true` if the sum of profits is less than 5%.

```nolang
SELECT Account_ID, Account_Name, SUM(Profit) BETWEEN 0 AND 5 * SUM(SUM(Profit)) OVER (ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) / 100 AS IsLowPercent
FROM "Opportunity"
GROUP BY Account_ID, Account_Name
LIMIT 10;

```

| Account ID         | Account Name      | isLowPercent |
| ------------------ | ----------------- | ------------ |
| 00137000003dT6qAAE | Alphenymp         | true         |
| 00137000003dT6rAAE | AboveRosa         | true         |
| 00137000003dT6sAAE | Acidyles          | true         |
| 00137000003dT6tAAE | Angelstage        | true         |
| 00137000003dT6uAAE | Animorror         | true         |
| 00137000003dT6vAAE | AnnouncerKing     | true         |
| 00137000003dT6wAAE | ApenguinInca      | true         |
| 00137000003dT6xAAE | AttractivePenguin | true         |
| 00137000003dT6yAAE | BearDigestAir     | true         |
| 00137000003dT6zAAE | BertramWillow     | true         |

## Date Example with TIMESTAMP

This example returns ten `CloseDate` values that are between two `TIMESTAMP` values, `2014-12-31` and `2015-12-31`.

```nolang
SELECT CloseDate
FROM "Opportunity"
WHERE CloseDate BETWEEN TIMESTAMP '2014-12-31 00:00:00' AND TIMESTAMP '2015-12-31 00:00:00'
LIMIT 10;

```

| CloseDate           |
| ------------------- |
| 2014-12-31 16:00:00 |
| 2015-01-01 16:00:00 |
| 2015-01-30 16:00:00 |
| 2015-01-31 16:00:00 |
| 2015-02-28 16:00:00 |
| 2015-03-30 17:00:00 |
| 2015-03-31 17:00:00 |
| 2015-04-29 17:00:00 |
| 2015-04-30 17:00:00 |
| 2015-05-30 17:00:00 |

## Date Example with EXTRACT

This example uses SQL for CRM Analytics’s `EXTRACT` function to access the `MONTH` values from the `CloseDate` field and return dates between April (4) and July (7).

```nolang
SELECT CloseDate
FROM "Opportunity"
WHERE EXTRACT(MONTH FROM CloseDate) BETWEEN 4 AND 7
LIMIT 10;
```

| CloseDate           |
| ------------------- |
| 2015-04-29 17:00:00 |
| 2015-04-30 17:00:00 |
| 2015-05-30 17:00:00 |
| 2015-05-31 17:00:00 |
| 2015-07-31 17:00:00 |

## Asymmetric and Symmetric Example

By default, the `BETWEEN` statement evaluates a value that falls between the lower and upper bounds in order of least to greatest as `true`. If the lower and upper bound values are reversed, `BETWEEN` evaluates the statement as `false`. To specify this behavior, use the `ASYMMETRIC` operator.

Let’s go back to the numeric example.

Here, the range is specified as `ASYMMETRIC BETWEEN 300 and 600`. The statement evaluates to `true`.

```nolang
SELECT price, origin, dest
FROM FlightsData
WHERE price ASYMMETRIC BETWEEN 300 and 600
ORDER BY price ASC

```

When the range is specified as `ASYMMETRIC BETWEEN 600 and 300`, the statement evaluates to `false`.

```nolang
SELECT price, origin, dest
FROM FlightsData
WHERE price ASYMMETRIC BETWEEN 600 and 300
ORDER BY price ASC

```

By using the `SYMMETRIC` operator, the order of the upper and lower bounds of your `BETWEEN` statement remain true if reversed. The order is irrelevant.

```nolang
SELECT price, origin, dest
FROM FlightsData
WHERE price SYMMETRIC BETWEEN 600 and 300
ORDER BY price ASC

```

By using `SYMMETRIC`, the `BETWEEN` statement evaluates to `true`.

Here’s the date example using `EXTRACT` and the `SYMMETRIC` operator. By including `SYMMETRIC`, the query returns the same results, even though the months are filtered `BETWEEN 7 AND 4`.

```nolang
SELECT CloseDate
FROM "Opportunity"
WHERE EXTRACT(MONTH FROM CloseDate) SYMMETRIC BETWEEN 7 AND 4
LIMIT 10;
```
