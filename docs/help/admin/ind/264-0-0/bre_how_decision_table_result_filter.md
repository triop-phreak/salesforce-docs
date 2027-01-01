---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef96a358aa0532c04f1fbcefabca79e087dc76471e4e57d8ed5598fda7870701
title: How Result Filters Work
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/bre_how_decision_table_result_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.bre_how_decision_table_result_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c9f6148875519960db53fc916b089abfdf1d4c3de2422ddebe7fe7ba813f320
description: When you create a decision table, you can specify how you want the table’s results to be filtered. The filter you choose determines whether you get a single matching result or multiple. If there are multiple results, filtering also determines the order in which the results appear.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# How Result Filters Work

When you create a decision table, you can specify how you want the table’s results to be filtered. The filter you choose determines whether you get a single matching result or multiple. If there are multiple results, filtering also determines the order in which the results appear.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

When you create a decision table, choose one of these filtering options based on your requirements and on how you want to use the results in the subsequent steps of a workflow or a process.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:19.342359767891683%">
        <col style="width:19.342359767891683%">
        <col style="width:61.315280464216634%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11773e72">Filter Result By</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11773e75">Result Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11773e78">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Filter Result By" class="slds-cell-wrap" style="vertical-align:top;" headers="d11773e72 ">First Match</td>

          <td data-label="Result Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d11773e75 ">Single Outcome</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11773e78 ">If your input yields multiple results from the lookup, this option shows the first
            record in the decision table’s source object.</td>

        </tr>
        <tr class="">
          <td data-label="Filter Result By" class="slds-cell-wrap" style="vertical-align:top;" headers="d11773e72 ">Output Order</td>

          <td data-label="Result Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d11773e75 ">Multiple Outcomes</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11773e78 ">If your input yields multiple results, this option shows all the matching results based
            on the order of the matching records in the decision table’s source object.</td>

        </tr>
        <tr class="">
          <td data-label="Filter Result By" class="slds-cell-wrap" style="vertical-align:top;" headers="d11773e72 ">Any Value</td>

          <td data-label="Result Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d11773e75 ">Single Outcome</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11773e78 ">
            <p>When
              your table has multiple rows with an identical combination of input and output values, this
              option returns the output values from only one of the rows. </p>
            <p>If the combination of
              your lookup values has only one matching output, this option returns the single matching
              output value.</p>
            <p style="margin-bottom:0;">If the combination of your lookup values has multiple, different
              matching outputs, this option returns an empty response.</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note For advanced decision tables, **First Match** returns the first matching row in the table's row order. Blank cells in optional input columns match any value, so a wildcard row authored above a more specific row can win — advanced decision tables don't select the most specific match. For details, see [How Null Values Work in Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_null_values_dt.htm&release=264.0.0&type=5 "How decision tables treat null and blank input cells depends on the table type. In standard decision tables, use the Consider Null Values for Lookup option to control how rows with null values are matched during lookup. In advanced decision tables, Consider Null Values for Lookup isn't supported. Blank cells in optional input columns always act as wildcards and match any supplied value.").

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_example.png)

Example A decision table is used to look up the daily fees to rent a car based on the car type and the city. Here’s how the decision table is structured.

   
| Serial Number | Car Type (Required Input) | City (Optional Input) | Daily Fees (Output) |
| --- | --- | --- | --- |
| 1 | Hatchback | New York | 50 |
| 2 | Hatchback | San Francisco | 48 |
| 3 | Hatchback | Chicago | 45 |
| 4 | Sedan | New York | 60 |
| 5 | Sedan | Chicago | 55 |
| 6 | Sedan | San Francisco | 58 |
| 7 | Sedan | New York | 60 |
| 8 | SUV | New York | 80 |
| 9 | SUV | Chicago | 75 |
| 10 | SUV | San Francisco | 78 |

When you call the decision table from a flow, the flow returns the results based on the filter you specified when you created the table. Let’s look at a few scenarios where different lookup values yield varying results based on the specified filter.

    
| Results Filtered By | Flow Configuration | Lookup Values | Flow Output | Explanation |
| --- | --- | --- | --- | --- |
| First Match | Include the Car Type input column for lookup | Sedan | 60 | Here, the flow looks for the value Sedan in the decision table. Rows 4, 5, 6 have the value Sedan in the Car Type input column. But the flow returns 60, which corresponds to Sedan and New York because it’s the first matching value in the table. |
| Output Order | Include the Car Type input column for lookup | SUV | 80, 75, 78 | Here, the flow looks for the value SUV in the decision table. Rows 8, 9, 10 have the value SUV in the Car Type input column. The flow returns the matching results for the three rows based on their order in the source object. |
| Any Value | Include the Car Type and City input columns for lookup | Sedan, New York | 60 | Here, the flow looks for the values Sedan and New York in the decision table. Rows 4 and 7 have the values Sedan in the Car Type and City input columns respectively. Because the input and output values for the two columns are identical, the output returns the single value 60. |