---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfaf71017fe5008eecbbc1d361e0d403adeb71207635b51accec96c84962751d
title: Migrate Legacy SQL Calculated Insights to Data 360 SQL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ci_legacy_sql_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ci_legacy_sql_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb26d95236a9aa1899c8f7431cd693521652f0c2a8f8443ee0b89eec7ad5453f
description: Use the migration process and function mapping to rewrite a Legacy SQL calculated insight with Data 360 SQL.
products:
  - Data 360
release: "264"
---
# Migrate Legacy SQL Calculated Insights to Data 360 SQL

Use the migration process and function mapping to rewrite a Legacy SQL calculated insight with Data 360 SQL.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d246998e68">User Permission Set
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d246998e68 ">To create an insight:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d246998e68 ">
            <p>Permission set: </p>
            <ul>
              <li>Data Cloud Architect</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Migration Process

There isn't an automated or in-place conversion from Legacy SQL to Data 360 SQL. Create a replacement calculated insight and validate its results before deleting the Legacy SQL calculated insight.

1. Review the Legacy SQL query and identify its functions and operators.
2. [Create a calculated insight](https://help.salesforce.com/s/articleView?id=data.c360_a_get_started_with_calculated_insights.htm&release=264.0.0&type=5 "Create a calculated insight with Data 360 SQL. Use SQL Insights Builder to validate your query and preview sampled results.") and use the function mapping on this page and [Data 360 SQL Operators for Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights_operators.htm&release=264.0.0&type=5 "Calculated insights support these Data 360 SQL operators.") to rewrite the query.
3. Check the syntax, preview the results, and compare the dimensions and measures with the Legacy SQL calculated insight.
4. Update dependencies that use the Legacy SQL calculated insight, such as segments and activations.
5. After you validate the replacement and its dependencies, delete the Legacy SQL calculated insight.

## Legacy SQL Function Mapping

Function signatures and behavior can differ between Legacy SQL and Data 360 SQL. Test each rewritten expression with representative data before replacing the existing calculated insight.

| Legacy SQL Function | Data 360 SQL Replacement | Migration Notes |
| --- | --- | --- |
| `MEAN` | `AVG` | Rename `MEAN` to `AVG`. |
| `FIRST` | `FIRST_VALUE(col) OVER (ORDER BY ...)` | Rewrite the aggregate as a window function with an explicit `ORDER BY`. Use `ANY_VALUE` when any row value is acceptable. |
| `LAST` | `LAST_VALUE(col) OVER (ORDER BY ...)` | Rewrite the aggregate as a window function. Set the window frame to end at `UNBOUNDED FOLLOWING` to return the last row. |
| `APPROX_COUNT_DISTINCT` | `APPROX_COUNT_DISTINCT` | Use `COUNT(DISTINCT ...)` when you require an exact count. |
| `PERCENTILE` | `PERCENTILE_CONT(f) WITHIN GROUP (ORDER BY col)` | Rewrite as an ordered-set aggregate. Use `PERCENTILE_DISC` to return a value from the input. |
| `STDDEV` | `STDDEV` | `STDDEV` is an alias for `STDDEV_SAMP`. Use `STDDEV_POP` for a population. |
| `CDPHOUR` | `DATE_TRUNC('hour', ts)` | Rewrite with `DATE_TRUNC`. Data 360 SQL recomputes the calculated insight each time that it runs. |
| `CDPDAY` | `DATE_TRUNC('day', ts)` | Rewrite with `DATE_TRUNC`. Data 360 SQL recomputes the calculated insight each time that it runs. |
| `CDPMONTH` | `DATE_TRUNC('month', ts)` | Rewrite with `DATE_TRUNC`. Data 360 SQL recomputes the calculated insight each time that it runs. |
| `CDPQUARTER` | `DATE_TRUNC('quarter', ts)` | Rewrite with `DATE_TRUNC`. Data 360 SQL recomputes the calculated insight each time that it runs. |
| `CDPYEAR` | `DATE_TRUNC('year', ts)` | Rewrite with `DATE_TRUNC`. Data 360 SQL recomputes the calculated insight each time that it runs. |
| `DATE_SUB` | `DATE_ADD('day', -n, date)` | Pass a negative offset and verify the unit and argument order. |
| `DATE_ADD` | `DATE_ADD('unit', n, ts)` | Add the date unit and change the argument order. |
| `DATEDIFF` | `DATEDIFF('unit', start, end)` | Add the date unit and verify the argument order and result sign. |
| `MONTHS_BETWEEN` | No function with the same name | Use `DATEDIFF` with month and day calculations, and verify fractional precision. |
| `DAYOFWEEK` | `EXTRACT(DOW FROM ts)` | Verify the day-of-week numbering against the Legacy SQL result. |
| `DAYOFMONTH` | `DAY` | Rename to `DAY`. |
| `DAYOFYEAR` | `EXTRACT(DOY FROM ts)` | Rewrite with `EXTRACT`. |
| `TO_DATE` | `TO_DATE` | Format patterns differ. Verify the format pattern. |
| `TO_TIMESTAMP` | `TO_TIMESTAMP` | Format patterns differ. Verify the format pattern. |
| `DATE_TRUNC` | `DATE_TRUNC('unit', ts)` | Quote the unit and verify that it's supported. |
| `HOUR_ADD` | `DATE_ADD('hour', n, ts)` | Rewrite with unit-based `DATE_ADD`. |
| `HOUR_SUB` | `DATE_ADD('hour', -n, ts)` | Rewrite with unit-based `DATE_ADD` and a negative offset. |
| `NOW` | `NOW()` | Add parentheses. |
| `SECOND_ADD` | `DATE_ADD('second', n, ts)` | Rewrite with unit-based `DATE_ADD`. |
| `SECOND_SUB` | `DATE_ADD('second', -n, ts)` | Rewrite with unit-based `DATE_ADD` and a negative offset. |
| `FIRST_VALUE` | `FIRST_VALUE` | Verify the window frame. |
| `LAST_VALUE` | `LAST_VALUE` | Set the window frame through `UNBOUNDED FOLLOWING` to return the last row. |
| `REGEXP` | `REGEXP_LIKE(col, pattern)` | Rewrite as `REGEXP_LIKE` or use the `~` operator. |
| `REGEXP_EXTRACT` | `REGEXP_SUBSTR` | Verify the capture-group argument. |
| `ISNULL` | `col IS NULL` | Rewrite as a predicate. For value substitution, use `COALESCE`. |
| `ISNOTNULL` | `col IS NOT NULL` | Rewrite as a predicate. |
| `IFNULL` | `COALESCE(a, b)` | Use `COALESCE` with two arguments. |
| `CONTAINS` | `CONTAINS` or `ICONTAINS` | Substring searches work without changes. Rewrite fuzzy and multi-column searches with explicit conditions or `REGEXP_LIKE`. |
| `LIKE` | `LIKE` | Use `ILIKE` for case-insensitive matching. |
| `RLIKE` | `REGEXP_LIKE(col, pattern)` | Rewrite as `REGEXP_LIKE` or use the `~` operator. |
| `NOTLIKE` | `col NOT LIKE pattern` | Rewrite as a two-word operator. |
| `NOTRLIKE` | `NOT REGEXP_LIKE(col, pattern)` | Rewrite as a predicate or use the `!~` operator. |
| `RAND` | `RANDOM` | Rename to `RANDOM`. |
| `LOG` | `LOG` | Verify the base argument. Use `LN` for the natural logarithm. |
| `IS_TRUE` | `col IS TRUE` | Rewrite as a predicate. |
| `IS_FALSE` | `col IS FALSE` | Rewrite as a predicate. |
| `HAS_BOOLEAN_VALUE` | `col IS NOT NULL` | Rewrite as a predicate. |
| `HAS_NO_BOOLEAN_VALUE` | `col IS NULL` | Rewrite as a predicate. |