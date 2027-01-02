---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dff2ea3c2d08b830449a7eeda37e2846553420953badce695777e44ec120acc3
title: Window Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-window.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-window.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ac8b3d4341be556d44857b6bad75894de85935a48d0b24844f4ab85f50bf224
products:
  - CRM Analytics
---

# Window Functions

A window function lets you perform calculations on a selection—or "window"—of rows that are related to the current row. Unlike a regular aggregate function, such as `avg()`, `sum()`, or `count()`, the row output of a window function isn’t grouped into a single row.

A window function takes this syntax.

```nolang
<WINDOW FUNCTION>(<PROJECTION EXPRESSION>) OVER ([PARTITION BY <RESET GROUPS>] [ORDER BY ORDER_CLAUSE] <FRAME_CLAUSE>) AS <LABEL>
```

<sfdocstbl><table><col /><col /><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td>window function</td><td><p>There are two types of window functions.</p> <p>An aggregate function performed over a specified group of rows related to the current row. SQL for CRM Analytics supports these aggregate functions.</p><ul><li><p><code>avg()</code></p></li><li><p><code>sum()</code></p></li><li><p><code>min()</code></p></li><li><p><code>max()</code></p></li><li><p><code>count()</code></p></li><li><p><code>percentile_disc()</code></p></li><li><p><code>percentile_cont()</code></p></li></ul> <p>A ranking function that returns a rank value for each row in the partition. SQL for CRM Analytics supports these rank functions.</p> <ul><li><p><code>rank()</code></p></li><li><p><code>dense_rank()</code></p></li><li><p><code>cume_dist()</code></p></li><li><p><code>row_number()</code></p></li></ul></td></tr><tr><td>projection expression</td><td>The expression that serves as the input to the window function.</td></tr><tr><td><code>PARTITION BY</code></td><td>Optional. Splits query results into smaller partitions based on the <code>reset_group</code>. When provided, the window function resets after it runs on each part. When you don't include <code>PARTITION BY</code>, all rows are treated as part of a single partition and the function doesn't reset.</td></tr><tr><td>reset_group</td><td>One or more columns that reset the windowing aggregation function when their value (or values) change.</td></tr><tr><td><code>ORDER BY</code></td><td>Optional. Provides a sorting order for rows in each partition. If ordering rows in a partition isn't relevant to your query, then don't include this clause.<p><code>ORDER BY</code> within a window function isn’t the sorting order for your query’s results.</p><p>To specify the order of query results, include the <code>ORDER BY</code> clause at the end of your query.</p></td></tr><tr><td>order_clause</td><td>The expressions by which to order the results within a window function partition.</td></tr><tr><td>frame_clause</td><td>Specifies a subset of rows within the current partition that make up the window "frame." The frame has a start and end value, such as <code>ROWS BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING</code>. If no end value is specified, the frame's end value defaults to the current row. For example, for <code>ROWS UNBOUNDED PRECEDING</code>, the frame starts at the beginning of the partition and ends at the current row. See the Example Frame Clause Values table for more examples.</td></tr><tr><td>label</td><td>The output column name.</td></tr></tbody></table></sfdocstbl>
|Frame Clause Value|Description|
|------------------|-----------|
|`ROWS UNBOUNDED PRECEDING`|From the beginning of the partition to the current row.|
|`ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`|From the beginning of the partition to the current row.|
|`ROWS BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING`|From the current row to the last row in the partition.|
|`ROWS BETWEEN UNBOUNDED PRECEDING TO {number} PRECEDING`|From the beginning of the partition to number rows before the current row.|
|`ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`|From the beginning of the partition to the end of the partition. Aggregates the full partition.|
|`ROWS BETWEEN CURRENT ROW AND {number} FOLLOWING`|From the current row to number rows after the current row in the partition.|

A ranking function returns a ranking value for each row in a partition.

| Function Name  | Description                                                                                                                                                                                                                     |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RANK()`       | Returns a ranking value for each row within a partition. If values are tied, `RANK()` assigns them the same ranking value and skips over the next ranking. For example, if 2 items are ranked at 2, the next-ranked value is 4. |
| `DENSE_RANK()` | Returns a ranking value for each row within a partition. Unlike `RANK()`, `DENSE_RANK()` doesn’t skip over a rank value if multiple entries are tied. If 2 items are ranked at 2, the next-ranked value is 3.                   |
| `CUME_DIST()`  | Returns the cumulative distribution between entries in a reset group.                                                                                                                                                           |
| `ROW_NUMBER()` | Returns the sequential number of a row in a partition, starting at 1.                                                                                                                                                           |

## Aggregation Example

Windowing in SQL for CRM Analytics is available for grouped queries only. This example looks at flights grouped by origin. The query has 3 window functions that demonstrate variations on the 3 parts of a windowing function: partitioning, ordering, and framing.

```nolang
SELECT origin, sum(price) as sum1,
sum(sum(price)) OVER (ORDER BY sum(price) ROWS UNBOUNDED PRECEDING) as sum2,
sum(sum(price)) OVER (PARTITION BY origin ORDER BY sum(price) ROWS UNBOUNDED PRECEDING) as sum3,
sum(sum(price)) OVER (ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) AS sum4
FROM "FlightsData"
WHERE dest='LAX'
GROUP BY origin
ORDER BY sum1
```

| origin | sum1 | sum2 | sum3 | sum4 |
| ------ | ---- | ---- | ---- | ---- |
| PHX    | 1500 | 1500 | 1500 | 5430 |
| SFO    | 1950 | 3450 | 1950 | 5430 |
| OAK    | 1980 | 5430 | 1980 | 5430 |

This query first executes the `WHERE` and `GROUP BY` clauses, so that each expression operates on flights whose destination is LAX. Each group has a column that contains the sum of all of its respective flights' prices.

**note:** The `WHERE`, `GROUP`, and `HAVING` clauses execute before windowing functions.

The subset of data with which we're concerned looks like this.

| Origin | Price |
| ------ | ----- |
| PHX    | 400   |
| PHX    | 500   |
| PHX    | 600   |
| SFO    | 550   |
| SFO    | 650   |
| SFO    | 750   |
| OAK    | 560   |
| OAK    | 660   |
| OAK    | 760   |

We've included `sum(price)` as `sum1` in this example for demonstration purposes only. The window functions return the same results regardless of whether `sum(price)` is included in the `SELECT` statement. `sum(price)` is a regular aggregate function. The expressions that follow it use `sum()` as a window function.

Here's the output for the first part of the query calculation.

```nolang
SELECT origin, sum(price) as sum1
FROM "FlightsData"
WHERE dest='LAX'
GROUP BY origin
```

| Origin | sum1 |
| ------ | ---- |
| PHX    | 1500 |
| SFO    | 1950 |
| OAK    | 1980 |

Let's break down the windowing functions line by line.

The first windowing function is: `sum(sum(price)) OVER (ORDER BY sum(price) ROWS UNBOUNDED PRECEDING) as sum2`. The window function `sum()` takes the argument `sum(price)` as the input for the window function `sum2`. The clause after `OVER` specifies the rows and the order in which the function operates on them. Since there’s no partitioning clause, all of the rows belong to the same partition.

The rows are sorted in ascending order of `sum(price)`. `ROWS UNBOUNDED PRECEDING` says apply this operation—`sum(sum(price))`—from the beginning of the partition to the current row. Because the query is already grouped by origin, there’s only one value corresponding to each origin. For `PHX`, that means taking the sum of `1500`. For the next row, `SFO`, the function calculates the sum of `sum1` in addition to the unbounded preceding ones—the `sum1` value of `PHX`, `1500 + 1950`. For the last group, `OAK`, the function sums up the `OAK` total in addition to the two preceding rows, `1500 + 1950 + 1980`. This window function computes a running sum of `sum(price)`, ordered by `sum(price)`.

The second windowing function is: `sum(sum(price)) OVER (PARTITION BY origin ORDER BY sum(price) ROWS UNBOUNDED PRECEDING)`. Partitioning by origin returns the groupings that the query established with the initial `GROUP BY` clause. By including the clause `ROWS UNBOUNDED PRECEDING`, we take the sum of all of the preceding rows within a particular origin. Since each origin's prices are already summed up, taking the sum is just each summed value. The results are the same as the results for `sum1`.

The third windowing function is: `sum(sum(price)) OVER (ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) as sum4`. Since partitioning isn't specified, all rows are part of the same partition. `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` starts the frame at the first row of the partition and continues to the last row. The function aggregates the full partition, which in this example is all of the rows.

## Ranking Example

This example demonstrates the differences between the `RANK()` and `DENSE_RANK()` functions.

```nolang
SELECT origin, SUM(price) as s,
    RANK() OVER (ORDER BY SUM(price) ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) as rnk,
    DENSE_RANK() OVER (ORDER BY SUM(price) DESC ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) as denserank
FROM "FlightsData"
GROUP BY origin
```

| origin | s    | rnk | denserank |
| ------ | ---- | --- | --------- |
| LAX    | 5400 | 8   | 1         |
| HI     | 3300 | 6   | 2         |
| SJC    | 3300 | 6   | 2         |
| ASE    | 2700 | 5   | 3         |
| ORD    | 2400 | 4   | 4         |
| OAK    | 1980 | 3   | 5         |
| SFO    | 1950 | 2   | 6         |
| PHX    | 1500 | 1   | 7         |

The `RANK()` function assigns the sum of the prices for all flights from `LAX` the highest rank. Because the `DENSE_RANK()` function specifies to order the rows descending, it assigns `LAX` the rank `1`.

Since `HI` and `SJC`’s sums are the same value, 3300, instead of assigning them values of `7` and `6`, `RANK()` skips over `7`. It assigns them both the rank `6`. By contrast, `DENSE_RANK()` assigns consecutive ranking values. It assigns `HI` and `SJC` the value `2`. `HI` and `SJC` have the next highest descending value after `LAX`, which has the ranking value `1`. The next value `DENSE_RANK()` assigns to `ASE` is `3`.
