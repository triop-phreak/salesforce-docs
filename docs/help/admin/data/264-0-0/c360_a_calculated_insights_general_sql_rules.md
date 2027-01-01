---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 807716aa0be123af5911974155c48622802f315fd2676e2ac3c23c113707278e
title: SQL Rules for Calculated Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_calculated_insights_general_sql_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights_general_sql_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c668379265bdc24b30f2ecf5925dbd706e443bd7a18238b6affc5acc2484e55
description: When you create a calculated insight with Data 360 SQL, follow output requirements and function support constraints.
products:
  - Data 360
release: "264"
---
# SQL Rules for Calculated Insights

When you create a calculated insight with Data 360 SQL, follow output requirements and function support constraints.

## Output Rules

Calculated insights use Data 360 SQL syntax. For syntax, clauses, data types, and query examples, see the [Data 360 SQL Reference](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/syntax.html). To confirm whether a function or operator works in Calculated Insights, see the [Data 360 SQL Function and Operator Support Matrix](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/support-matrix.html).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57836e52">Value Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57836e55">Rule</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Value Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d57836e52 ">Measures</td>

            <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d57836e55 ">A query must contain at least one measure. A measure is any field wrapped in an
              aggregation function.</td>

          </tr>
          <tr class="">
            <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d57836e55 ">Measures produced by <code>RANK</code> or by a <code>CASE</code>
              expression that contains an aggregate function are non-aggregatable. You must
              provide all defined dimensions when querying them.</td>

          </tr>
          <tr class="">
            <td data-label="Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d57836e52 ">Dimensions</td>

            <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d57836e55 ">Any attribute in the SELECT clause that isn't inside an aggregation function is
              treated as a dimension and must appear in the GROUP BY clause.</td>

          </tr>
          <tr class="">
            <td data-label="Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d57836e52 ">Currency fields</td>

            <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d57836e55 ">Currency data types aren't supported in Data 360 SQL calculated insights.</td>

          </tr>
        </tbody>
      </table>

## Unsupported Data 360 SQL Features

Calculated insights don’t support some Data 360 SQL functions and operators. Others support only specific argument types or variants.

Unsupported features include AI functions, JSON functions, `ARRAY_AGG`, `CORR`, `LISTAGG`, `result_scan`, and `unnest`. Check the [Data 360 SQL Function and Operator Support Matrix](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/support-matrix.html) before you use a function or operator in a calculated insight.